const express = require('express');
const router = express.Router();

const {
  getAllMoments,
  getMomentById
} = require('../controllers/moments.controller');

// 🎬 Moments list (with pagination & sorting)
router.get('/', getAllMoments);

// 🎯 Single moment detail
router.get('/:id', getMomentById);

module.exports = router;
