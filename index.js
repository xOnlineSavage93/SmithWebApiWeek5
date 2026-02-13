require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = 5000;

// This is the middleware 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// This is the connection to MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("Mongo Error:", err));

// This starts the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


const highScoreRoutes = require("./routes/highscores");
app.use("/api/highscores", highScoreRoutes);

