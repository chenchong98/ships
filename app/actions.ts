"use server";

import { createHmac, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createAdminSession, destroyAdminSession, requireAdmin } from "@/lib/auth";
import { insertCertificate, removeCertificatePhoto, storeCertificatePhoto } from "@/lib/certificates";

export type CertificateFormState = { error?: string };

const certificateSchema = z
  .object({
    certificateNumber: z.string().trim().min(1, "Certificate number is required.").max(100),
    recipientName: z.string().trim().min(1, "Recipient name is required.").max(160),
    programName: z.string().trim().min(1, "Certificate title is required.").max(180),
    issuerName: z.string().trim().min(1, "Issuer is required.").max(180),
    issuedOn: z.iso.date("Enter a valid issue date."),
    expiresOn: z.union([z.literal(""), z.iso.date("Enter a valid expiry date.")]),
    details: z.string().trim().max(3000, "Additional details must be under 3,000 characters."),
  })
  .refine((value) => !value.expiresOn || value.expiresOn >= value.issuedOn, {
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
    certificateNumber: formData.get("certificateNumber"),
    recipientName: formData.get("recipientName"),
    programName: formData.get("programName"),
    issuerName: formData.get("issuerName"),
    issuedOn: formData.get("issuedOn"),
    expiresOn: formData.get("expiresOn"),
    details: formData.get("details") ?? "",
  });

  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the certificate details." };

  const photo = formData.get("photo");
  if (!(photo instanceof File) || photo.size === 0) {
    return { error: "A certificate photo is required." };
  }

  let photoPath: string | null = null;
  let id: string;
  try {
    photoPath = await storeCertificatePhoto(photo);
    id = await insertCertificate({
      ...parsed.data,
      expiresOn: parsed.data.expiresOn || null,
      details: parsed.data.details || null,
      photoPath,
    });
  } catch (error) {
    if (photoPath) await removeCertificatePhoto(photoPath);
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
