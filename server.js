require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Ball = require('./models/Ball');
const Match = require('./models/Match');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Atlas Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => {
    console.error('❌ MongoDB Connection Failed:', err.message);
    process.exit(1);
  });

// ✅ Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', server_time: new Date().toISOString() });
});

// ✅ Fetch Sample Balls
app.get('/api/balls', async (req, res) => {
  try {
    const docs = await Ball.find().limit(50);
    res.json({ success: true, count: docs.length, data: docs });
  } catch (error) {
    res.status(500).json({ success:false, error: error.message });
  }
});

// ✅ Fetch Single Ball by ID
app.get('/api/balls/:id', async (req, res) => {
  try {
    const doc = await Ball.findById(req.params.id);
    if (!doc) return res.status(404).json({ success:false, message:"Ball not found" });
    res.json({ success:true, data: doc });
  } catch (error) {
    res.status(500).json({ success:false, error: error.message });
  }
});

// ✅ Natural Language Query API
app.post('/api/query', async (req, res) => {
  const { userQuery } = req.body || {};
  if (!userQuery) return res.status(400).json({ success:false, message: 'Query required' });

  try {
    const q = {};
    const uq = userQuery.toLowerCase();

    // Runs detection
    if (uq.includes('4s') || uq.includes('four')) q['runs.batter'] = 4;
    if (uq.includes('6s') || uq.includes('six')) q['runs.batter'] = 6;

    // Player detection
    const knownPlayers = ["V Kohli","RG Sharma","SA Yadav","JJ Roy","JC Buttler","Avesh Khan"];
    knownPlayers.forEach(p => {
      if (userQuery.toLowerCase().includes(p.toLowerCase())) q['batter'] = p;
    });

    // Fallback regex (by <name>)
    const byMatch = userQuery.match(/by\s+([A-Za-z .]+)/i);
    if (byMatch && !q['batter']) q['batter'] = byMatch[1].trim();

    const results = await Ball.find(q).limit(100);
    res.json({ success:true, parsed_query: q, count: results.length, data: results });

  } catch (error) {
    res.status(500).json({ success:false, error: error.message });
  }
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 WicketWise Backend running on port ${PORT}`));
