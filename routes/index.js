const express = require('express');
const router = express.Router();

// Import all route modules
const filtersRoutes = require('./filters.routes');
const searchRoutes = require('./search.routes');
const collectionsRoutes = require('./collections.routes');
const momentsRoutes = require('./moments.routes');

// Attach routes
router.use('/filters', filtersRoutes);
router.use('/search', searchRoutes);
router.use('/collections', collectionsRoutes);
router.use('/moments', momentsRoutes);
router.use("/admin", require("./balls.admin.routes"));

module.exports = router;
