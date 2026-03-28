const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const FoodItem = require('./models/FoodItem');
const Restaurant = require('./models/Restaurant');
const connectDB = require('./config/db');

dotenv.config();

const pizzaVarieties = [
    {
        name: 'Margherita Pizza',
        description: 'Classic delight with 100% real mozzarella cheese.',
        price: 299,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Pepperoni Pizza',
        description: 'Topped with classic pepperoni and extra cheese.',
        price: 349,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Veggie Paradise',
        description: 'Loaded with capsicum, tomatoes, onions, and black olives.',
        price: 329,
        image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'BBQ Chicken Pizza',
        description: 'Smoky BBQ sauce, grilled chicken, and red onions.',
        price: 449,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Farmhouse Pizza',
        description: 'A blend of fresh vegetables and herbs over a crisp crust.',
        price: 249,
        image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Cheese N Corn Pizza',
        description: 'Sweet and juicy golden corn with rich mozzarella cheese.',
        price: 279,
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Mexican Green Wave',
        description: 'A pizza loaded with crunchy onions, crisp capsicum, and juicy tomatoes with a sprinkle of exotic Mexican herbs.',
        price: 369,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Paneer Makhani Pizza',
        description: 'Paneer and capsicum on Makhani sauce, offering a unique flavor fusion.',
        price: 389,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Chicken Golden Delight',
        description: 'Double pepper barbecue chicken, golden corn, and extra cheese.',
        price: 499,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    },
    {
        name: 'Tandoori Paneer Pizza',
        description: 'Spicy tandoori paneer with capsicum and red paprika.',
        price: 429,
        image: 'https://images.unsplash.com/photo-1579684947550-22e945225d9a?w=500&auto=format&fit=crop&q=60',
        category: 'Pizza'
    }
];

const insertItems = async () => {
    try {
        await connectDB();
        
        let pizzaCategory = await Category.findOne({ name: 'Pizza' });
        if (!pizzaCategory) {
             pizzaCategory = await Category.create({ name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60' });
        }

        let restaurant = await Restaurant.findOne();
        if(!restaurant) {
            restaurant = await Restaurant.create({ name: 'Default Restaurant', address: '123 Main St' });
        }

        for (const item of pizzaVarieties) {
            // Check if exists
            const exists = await FoodItem.findOne({ name: item.name });
            if (!exists) {
                await FoodItem.create({
                    ...item,
                    category: pizzaCategory._id,
                    restaurant: restaurant._id
                });
                console.log(`Inserted: ${item.name}`);
            } else {
                console.log(`Skipped existing: ${item.name}`);
            }
        }

        console.log('Script completed');
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

insertItems();
