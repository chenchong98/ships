"use server";

import { createHmac, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createAdminSession, destroyAdminSession, requireAdmin } from "@/lib/auth";
import { insertCertificate, removeCertificatePhoto, storeCertificatePhoto } from "@/lib/certificates";

export type CertificateFormState = { error?: string };

const certificateSchema = z
  .object({
    certificateType: z.enum(["Licence", "GMDSS", "Ship Security Officer"]),
    certificateNumber: z.string().trim().min(1, "Certificate number is required.").max(100),
    recipientName: z.string().trim().min(1, "Recipient name is required.").max(160),
    issuerName: z.string().trim().min(1, "Issuer is required.").max(180),
    rank: z.string().trim().min(1, "Rank is required.").max(120),
    limitation: z.string().trim().min(1, "Limitation is required.").max(500),
    nationality: z.string().trim().min(1, "Nationality is required.").max(100),
    issuedOn: z.iso.date("Enter a valid issue date."),
    expiresOn: z.iso.date("Enter a valid expiry date."),
    details: z.string().trim().max(3000, "Additional details must be under 3,000 characters."),
  })
  .refine((value) => value.expiresOn >= value.issuedOn, {
    path: ["expiresOn"],
    message: "Expiry date must be on or after the issue date.",
  });

function safeEqual(left: string, right: string) {
  const leftDigest = createHmac("sha256", "certificate-login").update(left).digest();
  const rightDigest = createHmac("sha256", "certificate-login").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest) && left.length === right.length;
}

export async function loginAdmin(_previousState: CertificateFormState, formData: FormData): Promise<CertificateFormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (!configuredEmail || !configuredPassword) {
    return { error: "Admin sign-in is not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD." };
  }

  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    return { error: "Admin sign-in is unavailable. Set SESSION_SECRET to at least 32 characters in the deployment environment." };
  }

  if (email !== configuredEmail || !safeEqual(password, configuredPassword)) {
    return { error: "Email or password is incorrect." };
  }

  await createAdminSession(configuredEmail);
  redirect("/admin");
}

export async function logoutAdmin() {
  await destroyAdminSession();
  redirect("/");
}

export async function createCertificate(
  _previousState: CertificateFormState,
  formData: FormData,
): Promise<CertificateFormState> {
  await requireAdmin();

  const parsed = certificateSchema.safeParse({
    certificateType: formData.get("certificateType"),
    certificateNumber: formData.get("certificateNumber"),
    recipientName: formData.get("recipientName"),
    issuerName: formData.get("issuerName"),
    rank: formData.get("rank"),
    limitation: formData.get("limitation"),
    nationality: formData.get("nationality"),
    issuedOn: formData.get("issuedOn"),
    expiresOn: formData.get("expiresOn"),
    details: formData.get("details") ?? "",
  });

  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the certificate details." };

  const photo = formData.get("photo");
  if (!(photo instanceof File) || photo.size === 0) {
    return { error: "A certificate photo is required." };
  }
  const hasBlobCredentials = Boolean(process.env.BLOB_READ_WRITE_TOKEN) ||
    (Boolean(process.env.BLOB_STORE_ID) &&
      (process.env.VERCEL === "1" || Boolean(process.env.VERCEL_OIDC_TOKEN)));
  if (!hasBlobCredentials) {
    return { error: "Photo storage is not configured. Connect the Vercel Blob store to this project and redeploy." };
  }

  let photoPath: string;
  try {
    photoPath = await storeCertificatePhoto(photo);
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Choose an image")) {
      return { error: error.message };
    }
    if (error instanceof Error && error.message.startsWith("Photo must")) {
      return { error: error.message };
    }
    if (error instanceof Error && error.message.startsWith("The uploaded file")) {
      return { error: error.message };
    }
    console.error("Certificate photo upload failed:", error);
    return { error: "Photo upload failed. Check the Vercel Blob store configuration and try again." };
  }

  let id: string;
  try {
    id = await insertCertificate({
      ...parsed.data,
      details: parsed.data.details || null,
      photoPath,
    });
  } catch (error) {
    await removeCertificatePhoto(photoPath);
    if (error instanceof Error && error.message.includes("duplicate key")) {
      return { error: "That certificate number is already in use." };
    }
    if (error instanceof Error && error.message.startsWith("Choose an image")) {
      return { error: error.message };
    }
    if (error instanceof Error && error.message.startsWith("Photo must")) {
      return { error: error.message };
    }
    if (error instanceof Error && error.message.startsWith("The uploaded file")) {
      return { error: error.message };
    }
    throw error;
  }

  redirect(`/admin/certificates/${id}`);
}
