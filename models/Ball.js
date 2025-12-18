const mongoose = require('mongoose');

const ballSchema = new mongoose.Schema({
  ball_id: Number,
  inning: Number,
  over: Number,
  delivery_in_over: Number,
  batter: String,
  bowler: String,
  non_striker: String,
  runs: {
    batter: Number,
    extras: Number,
    total: Number
  },
  extras_type: String,
  wicket: {
    player_out: String,
    kind: String,
    fielders: [String]
  },
  match_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Match' }
});

module.exports = mongoose.model('Ball', ballSchema);
