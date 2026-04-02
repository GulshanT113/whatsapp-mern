// const { Server } = require("socket.io");

// let onlineUsers = [];

// // ================= HELPERS =================

// const addUser = (userId, socketId) => {
//   if (!onlineUsers.some((u) => u.userId === userId)) {
//     onlineUsers.push({ userId, socketId });
//   }
// };

// const removeUser = (socketId) => {
//   onlineUsers = onlineUsers.filter((u) => u.socketId !== socketId);
// };

// const getUser = (userId) => {
//   return onlineUsers.find((u) => u.userId === userId);
// };

// // ================= INIT SOCKET =================

// const initSocket = (server) => {
//   const io = new Server(server, {
//     cors: {
//       origin: "*",
//     },
//   });

//   io.on("connection", (socket) => {
//     console.log("User connected:", socket.id);

//     // ================= ADD USER =================

//     socket.on("addUser", (userId) => {
//       addUser(userId, socket.id);

//       io.emit("getOnlineUsers", onlineUsers);
//     });

//     // ================= SEND MESSAGE =================

//     socket.on(
//       "sendMessage",
//       ({ senderId, receiverId, message, conversationId }) => {
//         const receiver = getUser(receiverId);

//         if (receiver) {
//           io.to(receiver.socketId).emit("receiveMessage", {
//             senderId,
//             message,
//             conversationId,
//             createdAt: Date.now(),
//           });

//           // seen tick instantly
//           io.to(socket.id).emit("messageSeen");
//         }
//       },
//     );

//     // ================= TYPING =================

//     socket.on("typing", ({ senderId, receiverId }) => {
//       const receiver = getUser(receiverId);

//       if (receiver) {
//         io.to(receiver.socketId).emit("typing", senderId);
//       }
//     });

//     socket.on("stopTyping", ({ senderId, receiverId }) => {
//       const receiver = getUser(receiverId);

//       if (receiver) {
//         io.to(receiver.socketId).emit("stopTyping", senderId);
//       }
//     });

//     // ================= DISCONNECT =================

//     socket.on("disconnect", () => {
//       console.log("User disconnected:", socket.id);

//       removeUser(socket.id);

//       io.emit("getOnlineUsers", onlineUsers);
//     });
//   });
// };

// module.exports = initSocket;

const { Server } = require("socket.io");

let onlineUsers = [];

const addUser = (userId, socketId) => {
  const exists = onlineUsers.find((u) => u.userId === userId);

  if (!exists) {
    onlineUsers.push({ userId, socketId });
  }
};

const removeUser = (socketId) => {
  onlineUsers = onlineUsers.filter((u) => u.socketId !== socketId);
};

const getUser = (userId) => {
  return onlineUsers.find((u) => u.userId === userId);
};

const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    socket.on("addUser", (userId) => {
      addUser(userId, socket.id);

      io.emit("getOnlineUsers", onlineUsers);
    });

    socket.on("sendMessage", ({ senderId, receiverId, message }) => {
      const receiver = getUser(receiverId);

      if (receiver) {
        io.to(receiver.socketId).emit("receiveMessage", {
          senderId,
          text: message,
          createdAt: Date.now(),
        });

        io.to(socket.id).emit("messageSeen");
      }
    });

    socket.on("typing", ({ senderId, receiverId }) => {
      const receiver = getUser(receiverId);

      if (receiver) {
        io.to(receiver.socketId).emit("typing", senderId);
      }
    });

    socket.on("stopTyping", ({ senderId, receiverId }) => {
      const receiver = getUser(receiverId);

      if (receiver) {
        io.to(receiver.socketId).emit("stopTyping", senderId);
      }
    });

    socket.on("disconnect", () => {
      removeUser(socket.id);

      io.emit("getOnlineUsers", onlineUsers);

      console.log("Disconnected:", socket.id);
    });
  });
};

module.exports = initSocket;
