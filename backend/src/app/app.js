import express from "express"
import dotenv from "dotenv"
import cookieparser from "cookie-parser"
import cors from "cors"

import authRoutes from "../routes/auth.routes.js";
import messageRoutes from "../routes/message.routes.js"

dotenv.config();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(cookieparser());

app.use(
    cors({
        origin: ["http://localhost:5173"],
        credentials:true
    })
);

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/messages",messageRoutes);

export default app