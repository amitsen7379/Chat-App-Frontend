
import { io } from "socket.io-client";

const SOCKET_URL = "https://chat-app-backend-qxwy.onrender.com";

export const createSocket = (token) => {
  return io(SOCKET_URL, {
    auth: {
      token,
    },
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
  });
};
