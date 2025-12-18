const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  signature: String,
  meta: mongoose.Schema.Types.Mixed,
  info: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model('Match', matchSchema);
