// ================= IMPORTS =================

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");

// socket init file
const initSocket = require("./socket");

// ================= INITIALIZE APP =================

const app = express();
const server = http.createServer(app);

// ================= SOCKET INIT =================

initSocket(server);

// ================= MIDDLEWARE =================

app.use(cors());
app.use(express.json());

// ================= ROUTES =================

app.get("/", (req, res) => {
  res.send("WhatsApp MERN Backend Running 🚀");
});

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/users", require("./routes/userRoutes"));

app.use("/api/messages", require("./routes/messageRoutes"));

// ================= DATABASE CONNECTION =================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully ✅");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error ❌", err);
  });

// ================= SERVER START =================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
