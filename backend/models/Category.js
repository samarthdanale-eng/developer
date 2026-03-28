const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a category name'],
            unique: true
        },
        image: {
            type: String,
            default: 'no-photo.jpg'
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Category', categorySchema);
