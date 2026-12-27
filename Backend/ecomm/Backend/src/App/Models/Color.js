const mongoose = require('mongoose');

const ColorSchema = new mongoose.Schema({

    ColorName: {
        type: String,
        required: true
    },

    order: {
        type: Number
    },

    colorcode: {
        type: String,
    },

    slug: {
        type: String
    },

    status: {
        type: Boolean,
        default: true
    },

    created_at: {
        type: Date,
        default: Date.now
    },

    updated_at: {
        type: Date,
        default: Date.now
    }

})

const ColorModel = mongoose.model('Color', ColorSchema);

module.exports = { ColorModel };