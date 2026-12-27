import { S3Client } from "bun";

const s3 = new S3Client({
  region: "eu-west-1",
  bucket: "taskforge",
  accessKeyId: "test",
  secretAccessKey: "test",
});

const TYPES = new Set(["image/png", "image/jpeg"]);

function authorizeUpload(userId: number, type: string) {
  if (!TYPES.has(type))
    throw new Error("Type not allowed");
  const key = `users/${userId}/${crypto.randomUUID()}`;
  const url = s3.presign(key, {
    method: "PUT",
    expiresIn: 300, // seconds
    type,
  });
  return { key, url };
}

const { key, url } = authorizeUpload(7, "image/png");
const parsed = new URL(url);
console.log(key.startsWith("users/7/"));
console.log(parsed.host);
console.log(
  "expires:",
  parsed.searchParams.get("X-Amz-Expires"),
);
console.log(parsed.searchParams.has("X-Amz-Signature"));
