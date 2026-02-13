const mongoose = require("mongoose");

const HighScoreSchema = new mongoose.Schema({
    playerName: { type: String, required: true },
    score: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("HighScore", HighScoreSchema);

