const FoodItem = require('../models/FoodItem');

// @desc    Get all food items
// @route   GET /api/food
// @access  Public
const getFoodItems = async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                name: {
                    $regex: req.query.keyword,
                    $options: 'i'
                }
            }
            : {};

        const categoryFilter = req.query.category
            ? { category: req.query.category }
            : {};

        const restaurantFilter = req.query.restaurant
            ? { restaurant: req.query.restaurant }
            : {};

        const foodItems = await FoodItem.find({
            ...keyword,
            ...categoryFilter,
            ...restaurantFilter
        }).populate('category', 'name').populate('restaurant', 'name');

        res.json(foodItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get food item by ID
// @route   GET /api/food/:id
// @access  Public
const getFoodItemById = async (req, res) => {
    try {
        const foodItem = await FoodItem.findById(req.params.id)
            .populate('category', 'name')
            .populate('restaurant', 'name');

        if (foodItem) {
            res.json(foodItem);
        } else {
            res.status(404);
            throw new Error('Food item not found');
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a food item
// @route   POST /api/food
// @access  Private/Admin
const createFoodItem = async (req, res) => {
    try {
        const { name, description, price, image, category, restaurant } = req.body;

        const foodItem = new FoodItem({
            name,
            description,
            price,
            image,
            category,
            restaurant
        });

        const createdFoodItem = await foodItem.save();
        res.status(201).json(createdFoodItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a food item
// @route   PUT /api/food/:id
// @access  Private/Admin
const updateFoodItem = async (req, res) => {
    try {
        const { name, description, price, image, category, restaurant } = req.body;

        const foodItem = await FoodItem.findById(req.params.id);

        if (foodItem) {
            foodItem.name = name || foodItem.name;
            foodItem.description = description || foodItem.description;
            foodItem.price = price || foodItem.price;
            foodItem.image = image || foodItem.image;
            foodItem.category = category || foodItem.category;
            foodItem.restaurant = restaurant || foodItem.restaurant;

            const updatedFoodItem = await foodItem.save();
            res.json(updatedFoodItem);
        } else {
            res.status(404);
            throw new Error('Food item not found');
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a food item
// @route   DELETE /api/food/:id
// @access  Private/Admin
const deleteFoodItem = async (req, res) => {
    try {
        const foodItem = await FoodItem.findById(req.params.id);

        if (foodItem) {
            await FoodItem.deleteOne({ _id: foodItem._id });
            res.json({ message: 'Food item removed' });
        } else {
            res.status(404);
            throw new Error('Food item not found');
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFoodItems,
    getFoodItemById,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem
};
