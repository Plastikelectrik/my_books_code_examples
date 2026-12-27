import { S3Client } from "bun";
import { startFakeS3 } from "./fake-s3";

const service = startFakeS3();
const s3 = new S3Client({
  endpoint: service.url.origin, // your provider's address
  accessKeyId: "test",
  secretAccessKey: "test",
  bucket: "taskforge",
});

const file = s3.file("reports/2027-01.json");
await file.write(JSON.stringify({ done: 42 }), {
  type: "application/json",
});

console.log(await file.exists());
console.log(await file.json());

await file.delete();
console.log(await file.exists());
await service.stop(true);
