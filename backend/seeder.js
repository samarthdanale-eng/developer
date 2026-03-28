const mongoose = require('mongoose');
const dotenv = require('dotenv');
const users = require('./data/users');
const categories = require('./data/categories');
const restaurants = require('./data/restaurants');
const foodItems = require('./data/foodItems');
const User = require('./models/User');
const Category = require('./models/Category');
const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');
const Order = require('./models/Order');
const Cart = require('./models/Cart');
const connectDB = require('./config/db');
dotenv.config();

const importData = async () => {
    try {
        await Order.deleteMany();
        await Cart.deleteMany();
        await FoodItem.deleteMany();
        await Restaurant.deleteMany();
        await Category.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany(users);
        const createdCategories = await Category.insertMany(categories);
        const createdRestaurants = await Restaurant.insertMany(restaurants);

        const sampleFoodItems = foodItems.map((item) => {
            return {
                ...item,
                category: createdCategories[item.categoryIndex]._id,
                restaurant: createdRestaurants[item.restaurantIndex]._id
            };
        });

        await FoodItem.insertMany(sampleFoodItems);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Cart.deleteMany();
        await FoodItem.deleteMany();
        await Restaurant.deleteMany();
        await Category.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const start = async () => {
    await connectDB();
    if (process.argv[2] === '-d') {
        await destroyData();
    } else {
        await importData();
    }
};

start();
