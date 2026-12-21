import { Server } from "socket.io";
import http from "http";
import express from "express";
import userModel from "../models/user.model.js";

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    credentials: true,
  },
});

// Track multiple sockets/tabs per userId: Map<userId, Set<socketId>>
const userSocketMap = new Map();

export function getReceiverSocketId(userId) {
  const sockets = userSocketMap.get(String(userId));
  if (!sockets || sockets.size === 0) return null;
  return sockets.values().next().value;
}

function getOnlineUserIds() {
  return Array.from(userSocketMap.keys());
}

io.on("connection", async (socket) => {
  console.log("user connected", socket.id);

  const rawUserId = socket.handshake.query.userId;
  const userId =
    rawUserId && rawUserId !== "undefined" ? String(rawUserId) : null;

  if (userId) {
    if (!userSocketMap.has(userId)) {
      userSocketMap.set(userId, new Set());
    }
    userSocketMap.get(userId).add(socket.id);
    socket.join(userId);

    try {
      await userModel.findByIdAndUpdate(userId, {
        isOnline: true,
        lastSeen: new Date(),
      });
    } catch (err) {
      console.error("Error updating online status on connect:", err.message);
    }

    io.emit("getOnlineUsers", getOnlineUserIds());
  }

  socket.on("typing", ({ receiverId }) => {
    if (!userId || !receiverId) return;
    io.to(String(receiverId)).emit("typing", { senderId: userId });
  });

  socket.on("stopTyping", ({ receiverId }) => {
    if (!userId || !receiverId) return;
    io.to(String(receiverId)).emit("stopTyping", { senderId: userId });
  });

  socket.on("disconnect", async () => {
    console.log("user disconnected", socket.id);

    if (userId && userSocketMap.has(userId)) {
      const userSockets = userSocketMap.get(userId);
      userSockets.delete(socket.id);

      if (userSockets.size === 0) {
        userSocketMap.delete(userId);
        try {
          await userModel.findByIdAndUpdate(userId, {
            isOnline: false,
            lastSeen: new Date(),
          });
        } catch (err) {
          console.error(
            "Error updating offline status on disconnect:",
            err.message
          );
        }
      }

      io.emit("getOnlineUsers", getOnlineUserIds());
    }
  });
});

export { app, server, io };
