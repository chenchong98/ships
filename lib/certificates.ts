import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { db } from "@/lib/db";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = {
  "image/jpeg": { extension: "jpg", signature: [0xff, 0xd8, 0xff] },
  "image/png": { extension: "png", signature: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] },
  "image/webp": { extension: "webp", signature: [0x52, 0x49, 0x46, 0x46] },
} as const;

export async function storeCertificatePhoto(file: File) {
  if (file.size === 0 || file.size > MAX_PHOTO_BYTES) {
    throw new Error("Choose an image smaller than 5 MB.");
  }

  const fileType = PHOTO_TYPES[file.type as keyof typeof PHOTO_TYPES];
  if (!fileType) throw new Error("Photo must be a JPEG, PNG, or WebP image.");

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!fileType.signature.every((byte, index) => bytes[index] === byte)) {
    throw new Error("The uploaded file does not match its image type.");
  }
  if (file.type === "image/webp" && bytes.toString("ascii", 8, 12) !== "WEBP") {
    throw new Error("The uploaded file does not match its image type.");
  }

  const fileName = `${randomUUID()}.${fileType.extension}`;
  const uploadDirectory = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDirectory, { recursive: true });
  await writeFile(path.join(uploadDirectory, fileName), bytes, { flag: "wx" });
  return `/uploads/${fileName}`;
}

export async function removeCertificatePhoto(photoPath: string | null) {
  if (!photoPath || !/^\/uploads\/[a-f0-9-]+\.(jpg|png|webp)$/.test(photoPath)) return;
  await unlink(path.join(process.cwd(), "public", photoPath.slice(1))).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
  });
}

export async function insertCertificate(certificate: {
  certificateType: string;
  certificateNumber: string;
  recipientName: string;
  issuerName: string;
  rank: string;
  limitation: string;
  nationality: string;
  issuedOn: string;
  expiresOn: string;
  details: string | null;
  photoPath: string | null;
}) {
  const id = randomUUID();
  await db.query(
    `INSERT INTO certificates
      (id, certificate_number, recipient_name, program_name, issuer_name,
       issued_on, expires_on, details, photo_path, certificate_type, rank, limitation, nationality)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
    [
      id,
      certificate.certificateNumber,
      certificate.recipientName,
      certificate.certificateType,
      certificate.issuerName,
      certificate.issuedOn,
      certificate.expiresOn,
      certificate.details,
      certificate.photoPath,
      certificate.certificateType,
      certificate.rank,
      certificate.limitation,
      certificate.nationality,
    ],
  );
  return id;
}
