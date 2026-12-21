import express from "express";
import dotenv from "dotenv";
import cookieparser from "cookie-parser";
import cors from "cors";

import authRoutes from "../routes/auth.routes.js";
import messageRoutes from "../routes/message.routes.js";
import { app, server, io } from "../lib/socket.js";

dotenv.config();

app.use(express.json({ limit: "10mb" }));
app.use(cookieparser());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

export { app, server, io };
export default app;
