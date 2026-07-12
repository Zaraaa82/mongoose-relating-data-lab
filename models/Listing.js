const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    streetAddress: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    size: {
        type: Number,
        min: 1,
        required: true
    }, 
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {timestamps: true});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
