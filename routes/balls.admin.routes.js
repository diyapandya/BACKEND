const express = require("express");
const mongoose = require("mongoose");
const Ball = require("../models/Ball");

const router = express.Router();

// ⚠️ TEMP ADMIN ROUTE — DELETE AFTER USE
router.delete("/balls/by-match/:matchId", async (req, res) => {
  try {
    const { matchId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res.status(400).json({ error: "Invalid match id" });
    }

    const result = await Ball.deleteMany({
      match_id: matchId
    });

    res.json({
      message: "Balls deleted successfully",
      deletedCount: result.deletedCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
