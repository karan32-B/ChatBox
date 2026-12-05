import { io } from "socket.io-client";

const socketOrigin = (process.env.REACT_APP_API_URL || "http://localhost:5000").replace(/\/+$/, "");

const socket = io(socketOrigin, {
  autoConnect: false,
  withCredentials: true,
});

export default socket;
