require("dotenv").config();

const express = require("express");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");
const createRatingsTable = require("./database/ratingsTable");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static("uploads"));

const orderRoutes = require("./routes/orderRoutes");
const ratingRoutes = require("./routes/ratingRoutes");

app.use("/api", orderRoutes);
app.use("/api", contactRoutes);
app.use("/api", ratingRoutes);

app.get("/", (req, res) => {
  res.send("NexVora API Running");
});

const startServer = async () => {
  try {
    await createRatingsTable();

    app.listen(process.env.PORT, () => {
      console.log(
        `Server running on port ${process.env.PORT}`
      );
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
