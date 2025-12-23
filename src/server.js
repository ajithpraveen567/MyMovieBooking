const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const sequelize = require("./config/db");
const redis = require("./config/redis");

const authRoutes = require("./routes/auth.routes");
const bookingRoutes = require("./routes/booking.routes");
const showRoutes = require("./routes/show.routes");

const app = express();
const server = http.createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api", showRoutes); // Mounts /api/shows and /api/seats

// Socket handler
require("./sockets/seat.socket")(io, redis);

// DB sync + server start
sequelize.sync({ alter: true }).then(() => {
  server.listen(5000, () => {
    console.log("✅ Backend running on http://localhost:5000");
  });
}).catch(err => {
  console.error("❌ DB sync failed:", err);
});
