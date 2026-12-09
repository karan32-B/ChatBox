import { io } from "socket.io-client";

const socketOrigin = (process.env.REACT_APP_API_URL || "https://chatbox-k5d5.onrender.com").replace(/\/+$/, "");

const socket = io(socketOrigin, {
  autoConnect: false,
  withCredentials: true,
});

export default socket;
