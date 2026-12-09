import express from "express";
import dotenv from "dotenv";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cookie from "cookie";
import jwt from "jsonwebtoken";
import connectDB from "./config/database.js";
import userRoute from "./routes/userRoute.js";
import cookieParser from "cookie-parser";
import messageRoute from "./routes/messageRoute.js";
import cors from "cors";

dotenv.config({});

const app = express();
const PORT = process.env.PORT || 5000;
const httpServer = createServer(app);

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// frontend request from which origin
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "https://chatbox-kumark69950-6565.vercel.app")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOption = {
  origin: allowedOrigins,
  credentials: true,
};

app.use(cors(corsOption));

const io = new Server(httpServer, { cors: corsOption });
app.set("io", io);

io.use((socket, next) => {
  try {
    const token = cookie.parse(socket.handshake.headers.cookie || "").biscuit;
    if (!token) {
      return next(new Error("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (typeof decoded === "string" || !decoded.userId) {
      return next(new Error("Invalid authentication token"));
    }

    socket.data.userId = String(decoded.userId);
    return next();
  } catch {
    return next(new Error("Invalid authentication token"));
  }
});

io.on("connection", (socket) => {
  socket.join(`user:${socket.data.userId}`);
});

//routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    console.error("JSON parse error:", err.message);
    return res.status(400).json({
      message: "Invalid JSON payload. Please send a valid JSON body.",
      details: err.message,
    });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

const startServer = async () => {
  const requiredEnvironment = ["MONGO_URI", "JWT_SECRET_KEY"];
  const missingEnvironment = requiredEnvironment.filter((name) => !process.env[name]);
  if (missingEnvironment.length > 0) {
    console.error(`Cannot start backend. Set these environment variables: ${missingEnvironment.join(", ")}`);
    process.exitCode = 1;
    return;
  }

  try {
    await connectDB();
  } catch (error) {
    console.error("Cannot start backend because MongoDB connection failed.", error.message);
    process.exitCode = 1;
    return;
  }

  httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();