import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFoodItems } from '../features/food/foodSlice';
import { toast } from 'react-toastify';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';

function Menu() {
    const dispatch = useDispatch();
    const { foodItems, isLoading, isError, message } = useSelector(
        (state) => state.food
    );

    useEffect(() => {
        dispatch(fetchFoodItems(''));

        if (isError) {
            toast.error("Using offline menu. Database connection failed.");
        }
    }, [dispatch, isError, message]);

    const fallbackFoodItems = [
        {
            _id: 'pizza1',
            name: 'Margherita Pizza',
            description: 'Classic delight with 100% real mozzarella cheese.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        },
        {
            _id: 'burger1',
            name: 'Classic Cheeseburger',
            description: 'A juicy beef patty topped with melted cheddar cheese.',
            price: 149,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'sushi1',
            name: 'California Roll',
            description: 'Crab meat, cucumber, and avocado rolled in nori and sushi rice.',
            price: 249,
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        },
        {
            _id: 'sandwich1',
            name: 'Club Sandwich',
            description: 'Triple-decker sandwich with chicken, bacon, lettuce, tomato, and mayo.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sandwich' }
        },
        {
            _id: 'snack1',
            name: 'French Fries',
            description: 'Crispy golden potato fries served with ketchup and mayo.',
            price: 99,
            image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Snacks' }
        },
        {
            _id: 'drink1',
            name: 'Classic Mojito',
            description: 'Refreshing blend of mint, lime, sugar, and soda water.',
            price: 149,
            image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'breakfast1',
            name: 'Avocado Toast',
            description: 'Mashed avocado on toasted artisan bread with cherry tomatoes.',
            price: 179,
            image: 'https://images.unsplash.com/photo-1588137378633-ceaa8ba53942?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Breakfast' }
        },
        {
            _id: 'pizza2',
            name: 'Pepperoni Pizza',
            description: 'Double pepperonni on our classic base with mozzarella.',
            price: 299,
            image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        }
    ];

    const displayItems = foodItems && foodItems.length > 0 ? foodItems : fallbackFoodItems;

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Our Menu</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {Array.isArray(displayItems) && displayItems.map((item) => (
                        <div key={item._id || Math.random()} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all duration-300">
                            <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                                <img
                                    src={item.image !== 'no-photo.jpg' ? item.image : `https://source.unsplash.com/random/400x300/?food,${item.name}`}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400';
                                    }}
                                />
                                <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-bold text-gray-900 dark:text-white shadow transition-colors">
                                    ${item.price ? Number(item.price).toFixed(2) : '0.00'}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate pr-4 transition-colors">{item.name}</h3>
                                </div>
                                <div className="flex items-center justify-between mb-3">
                                    {(item.category && item.category.name) ? (
                                        <span className="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs px-2 py-1 rounded-full font-medium transition-colors">
                                            {item.category.name}
                                        </span>
                                    ) : (
                                        <span className="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs px-2 py-1 rounded-full font-medium transition-colors opacity-0">
                                            -
                                        </span>
                                    )}
                                    <Rating itemId={item._id} />
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-2 h-10 transition-colors">
                                    {item.description}
                                </p>

                                <QuantityController item={item} />
                            </div>
                        </div>
                    ))}

                    {displayItems && displayItems.length === 0 && (
                        <div className="col-span-full text-center py-12 text-gray-500">
                            No food items found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Menu;
