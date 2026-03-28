const express = require('express');
const router = express.Router();
const {
    getFoodItems,
    getFoodItemById,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem
} = require('../controllers/foodItemController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
    .get(getFoodItems)
    .post(protect, admin, createFoodItem);

router.route('/:id')
    .get(getFoodItemById)
    .put(protect, admin, updateFoodItem)
    .delete(protect, admin, deleteFoodItem);

module.exports = router;
