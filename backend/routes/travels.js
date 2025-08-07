const express = require('express');
const router = express.Router();
const Travel = require('../models/Travel');

router.post('/', async (req, res) => {
    const travel = new Travel(req.body);
    await travel.save();
    res.send(travel);
});

router.get('/', async (req, res) => {
    const travels = await Travel.find().populate('user');
    res.send(travels);
});

module.exports = router;