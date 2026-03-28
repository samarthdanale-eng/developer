const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a restaurant name']
        },
        description: {
            type: String,
            required: [true, 'Please add a description']
        },
        image: {
            type: String,
            default: 'no-photo.jpg'
        },
        address: {
            type: String,
            required: [true, 'Please add an address']
        },
        rating: {
            type: Number,
            min: [1, 'Rating must be at least 1'],
            max: [5, 'Rating cannot be more than 5'],
            default: 4.5
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Restaurant', restaurantSchema);
