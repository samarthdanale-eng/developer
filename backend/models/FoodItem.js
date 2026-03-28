const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a food name']
        },
        description: {
            type: String,
            required: [true, 'Please add a description']
        },
        price: {
            type: Number,
            required: [true, 'Please add a price']
        },
        image: {
            type: String,
            default: 'no-photo.jpg'
        },
        category: {
            type: mongoose.Schema.ObjectId,
            ref: 'Category',
            required: true
        },
        restaurant: {
            type: mongoose.Schema.ObjectId,
            ref: 'Restaurant',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('FoodItem', foodItemSchema);
