import express from 'express';
import cors from "cors";
import routes from "./routes/index.route";
import dotenv from "dotenv";
import { connectDB } from './config/database';
import cookieParser = require('cookie-parser');

// Load biến môi trường
dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.set("trust proxy", 1);

// Kết nối DB
connectDB();

// Cấu hình CORS (hỗ trợ nhiều domain ngăn cách bằng dấu phẩy qua FRONTEND_URL)
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
      callback(null, true);
    } else {
      callback(new Error(`Origin ${origin} not allowed by CORS`));
    }
  },
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true // Cho phép gửi cookie
}));

// Cho phép gửi data lên dạng json
app.use(express.json());

// Cấu hình lấy cookie
app.use(cookieParser());

// Health check & trang gốc cho Render / giám sát dịch vụ
app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "IT Jobs Backend API is running",
    health: "/health"
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Thiết lập đường dẫn
app.use("/", routes);

app.listen(port, () => {
  console.log(`Website đang chạy trên cổng ${port}`);
});