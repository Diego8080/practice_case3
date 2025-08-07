const mongoose = require('mongoose');

const TravelSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: String,
    description: String,
    location: String,
    cost: Number,
    rating: {
        safety: Number,
        transportation: Number,
        crowd: Number,
        vegetation: Number
    },
    image: String,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Travel', TravelSchema);