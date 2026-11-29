import express from "express";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import authRouter from "./routes/authRoute.js";
import userRouter from "./routes/userRoutes.js";
import postRouter from "./routes/postRoutes.js";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", authRouter);
app.use("/api/v1", userRouter);
app.use("/api/v1/post", postRouter);

mongoose
  .connect("mongodb://localhost/twitter")
  .then(() => {
    console.log("mongo db is connected successfully..");
  })
  .catch((e) => {
    console.log(e.message);
  });
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`server is runnig on port ${PORT}...`);
});
