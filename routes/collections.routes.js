const express = require('express');
const router = express.Router();

const {
  getAllCollections,
  getCollectionById
} = require('../controllers/collections.controller');

// 📚 Collections
router.get('/', getAllCollections);
router.get('/:id', getCollectionById);

module.exports = router;
