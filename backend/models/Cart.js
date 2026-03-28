const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
            unique: true // One cart per user
        },
        items: [
            {
                foodItem: {
                    type: mongoose.Schema.ObjectId,
                    ref: 'FoodItem',
                    required: true
                },
                qty: {
                    type: Number,
                    required: true,
                    default: 1
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Cart', cartSchema);
