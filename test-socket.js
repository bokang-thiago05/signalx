const { io } = require("socket.io-client");

// 🔥 replace with your JWT token
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImJlbGVuZ2Jva2FuZ21hbGVib0BnbWFpbC5jb20iLCJzdWIiOiJiYzFiOGJjMS00YWVhLTRmMDktYWEwNi01ZTBkNTAzNDE0MzkiLCJpYXQiOjE3NzM5MjY1MTYsImV4cCI6MTc3NDAxMjkxNn0.kpt8gSNIKv4DLeBNDjgeNvwgraGBtmgtfeLtnF6W6g0";

const socket = io("http://localhost:3000", {
  auth: { token },
});

// ✅ connected
socket.on("connect", () => {
  console.log("Connected:", socket.id);

  // join your room
  socket.emit("join", { userId: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImJlbGVuZ2Jva2FuZ21hbGVib0BnbWFpbC5jb20iLCJzdWIiOiJiYzFiOGJjMS00YWVhLTRmMDktYWEwNi01ZTBkNTAzNDE0MzkiLCJpYXQiOjE3NzM5MjY1MTYsImV4cCI6MTc3NDAxMjkxNn0.kpt8gSNIKv4DLeBNDjgeNvwgraGBtmgtfeLtnF6W6g0" });

  // send message
  socket.emit("sendMessage", {
    toUserId: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImJlbGVuZ2Jva2FuZ21hbGVib0BnbWFpbC5jb20iLCJzdWIiOiJiYzFiOGJjMS00YWVhLTRmMDktYWEwNi01ZTBkNTAzNDE0MzkiLCJpYXQiOjE3NzM5MjY1MTYsImV4cCI6MTc3NDAxMjkxNn0.kpt8gSNIKv4DLeBNDjgeNvwgraGBtmgtfeLtnF6W6g0",
    content: "Hello from socket test 🚀",
  });
});

// ✅ receive message
socket.on("receiveMessage", (msg) => {
  console.log("New message:", msg);
});

// ❌ error
socket.on("disconnect", () => {
  console.log("Disconnected");
});