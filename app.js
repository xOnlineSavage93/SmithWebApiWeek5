// app.js (SERVER ONLY)
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const highScoreRoutes = require("./routes/highscores");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static site (your game)
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/highscores", highScoreRoutes);

// MongoDB connect

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Mongo Error:", err);
  });
