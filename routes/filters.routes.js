const express = require('express');
const router = express.Router();

// ✅ TEMP controllers (for route testing)

// Players
router.get('/players', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Players route working'
  });
});

// Bowlers
router.get('/bowlers', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Bowlers route working'
  });
});

// Years
router.get('/years', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Years route working'
  });
});

// Teams
router.get('/teams', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Teams route working'
  });
});

// Venues
router.get('/venues', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Venues route working'
  });
});

// Match Types
router.get('/match-types', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Match types route working'
  });
});

// Tournaments
router.get('/tournaments', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Tournaments route working'
  });
});

// Categories
router.get('/categories', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Categories route working'
  });
});

// Filtered moments
router.get('/moments', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Filtered moments route working',
    query: req.query
  });
});

module.exports = router;
