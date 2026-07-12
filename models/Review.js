const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    reviewTitle: {
        type: String,
        required: true,
        minLength:3,
        maxLenth: 100
    },
    reviewBody:{
        type: String,
        required: true,
        minLength: 10,
        maxLength:600
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {timestamps: true});

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review

