const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({

    CategoryName: {
        type: String,
        required: true
    },

    order: {
        type: Number
    },

    CategoryImage: {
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

const CategoryModel = mongoose.model('category', CategorySchema);

module.exports = { CategoryModel };