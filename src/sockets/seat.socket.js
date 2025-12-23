module.exports = (io, redis) => {
  io.on("connection", socket => {

    // HOLD SEAT (Replaces lock-seat)
    socket.on("hold-seat", async ({ showId, seatId, userId }) => {
      const key = `seat:${showId}:${seatId}`;

      // Check if already held by another user
      const existingHolder = await redis.get(key);
      if (existingHolder && existingHolder !== userId) {
        socket.emit("seat-error", { message: "Seat already held by another user" });
        return;
      }

      // Set Hold with 180s (3 mins) expiry
      // Value can be userId to identify owner
      const success = await redis.set(key, userId || "LOCKED", {
        NX: false, // Allow overwrite if same user (refresh timer)? OR true if strictly new.
        // Let's use false to allow "refreshing" property if needed, but logic simpler with NX=true usually.
        // But if user re-clicks, we might wanna refresh.
        // Let's stick to simple:
        EX: 180
      });

      // Broadcast to all
      io.emit("seat-held", { seatId, holder: userId });
    });

    // CANCEL HOLD
    socket.on("cancel-hold", async ({ showId, seatId }) => {
      const key = `seat:${showId}:${seatId}`;
      await redis.del(key);
      io.emit("seat-released", { seatId });
    });

    // Handle Disconnect? Maybe simple timeout is enough provided by Redis TTL.
  });
};
