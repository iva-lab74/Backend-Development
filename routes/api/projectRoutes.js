//only supposed to logged in
const express = require('express');
const router = express.Router();

const protection = require('../../utils/auth');
const Project = require('../../models/Proj');
router.use(protection);

//export
module.exports = router;

