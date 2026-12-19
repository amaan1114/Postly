import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import { config } from "./config/config.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import postRouter from "./module/posts/post.route.js";
import userRouter from "./module/users/user.route.js";

const app = express();

app.use(cors({ origin: config.clientOrigins, credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use("/api/users", userRouter);
app.use("/api/posts", postRouter);
app.use(globalErrorHandler);

export default app;