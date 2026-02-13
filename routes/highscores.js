const express = require("express");
const router = express.Router();
const HighScore = require("../models/HighScore");

// This is the Post
router.post("/", async (req, res) => {
    try {
        const { playerName, score } = req.body;

        const newScore = await HighScore.create({ playerName, score });

        res.status(201).json(newScore);
    } catch (err) {
        res.status(400).json({ error: "Could not save score" });
    }
});

// This is the Get
router.get("/", async (req, res) => {
    const scores = await HighScore.find().sort({ score: -1 });
    res.json(scores);
});

module.exports = router;
