const express = require('express');
const router = express.Router();
const protection = require('../../utils/auth');
const Project = require('../../models/Proj');

router.use(protection);

module.exports = router;