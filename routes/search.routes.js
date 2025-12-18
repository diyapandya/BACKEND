const express = require('express');
const router = express.Router();

const { searchMoments } = require('../controllers/search.controller');

// 🔍 Search moments
router.get('/', searchMoments);

module.exports = router;
