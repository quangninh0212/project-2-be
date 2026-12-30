import dotenv from "dotenv";
import mongoose from "mongoose";
import { runSeed } from "./helpers/seed.helper";

dotenv.config();

async function main() {
  if (!process.env.DATABASE) {
    console.error("Thiếu biến môi trường DATABASE trong file .env");
    process.exit(1);
  }

  const reset = process.argv.includes("--reset");
  await mongoose.connect(process.env.DATABASE);
  console.log("Kết nối DB thành công!");

  await runSeed({ reset });
  await mongoose.disconnect();
  console.log("Hoàn tất seed dữ liệu project-2-be!");
}

main().catch((err) => {
  console.error("Lỗi khi seed dữ liệu project-2-be:", err);
  process.exit(1);
});
