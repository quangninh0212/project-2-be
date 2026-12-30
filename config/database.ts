import mongoose from "mongoose";
import { seedIfEmpty } from "../helpers/seed.helper";

export const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.DATABASE}`);
    console.log("Kết nối DB thành công!");
    if (process.env.AUTO_SEED !== "false") {
      await seedIfEmpty();
    }
  } catch (error) {
    console.log("Kết nối DB thất bại!", error);
  }
}