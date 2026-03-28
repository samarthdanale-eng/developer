import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { fetchFoodItems } from '../features/food/foodSlice';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';

function PizzaMenu() {
    const dispatch = useDispatch();
    const { foodItems, isLoading, isError, message } = useSelector(
        (state) => state.food
    );

    useEffect(() => {
        dispatch(fetchFoodItems('Pizza'));

        if (isError) {
            toast.error(message);
        }
    }, [dispatch, isError, message]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    const mockPizzas = [
        {
            _id: 'p1',
            name: 'Margherita Pizza',
            description: 'Classic delight with 100% real mozzarella cheese.',
            price: 299,
            image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        },
        {
            _id: 'p2',
            name: 'Pepperoni Pizza',
            description: 'Topped with classic pepperoni and extra cheese.',
            price: 349,
            image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        },
        {
            _id: 'p3',
            name: 'Veggie Paradise',
            description: 'Loaded with capsicum, tomatoes, onions, and black olives.',
            price: 329,
            image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        },
        {
            _id: 'p4',
            name: 'BBQ Chicken Pizza',
            description: 'Smoky BBQ sauce, grilled chicken, and red onions.',
            price: 449,
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        },
        {
            _id: 'p5',
            name: 'Farmhouse Pizza',
            description: 'A blend of fresh vegetables and herbs over a crisp crust.',
            price: 249,
            image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        },
        {
            _id: 'p6',
            name: 'Cheese N Corn Pizza',
            description: 'Sweet and juicy golden corn with rich mozzarella cheese.',
            price: 279,
            image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Pizza' }
        }
    ];

    // Fallback if not filtered by API correctly, but API takes category string
    let pizzaVarieties = Array.isArray(foodItems) 
        ? foodItems.filter(item => item?.category?.name === 'Pizza') 
        : [];
        
    if (pizzaVarieties.length === 0) {
        pizzaVarieties = mockPizzas;
    }

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Pizza Varieties</h1>

                {pizzaVarieties.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No pizzas found. Please ensure they are loaded in the database.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {pizzaVarieties.map((item) => (
                            <div key={item._id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all duration-300">
                                <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                                    <img
                                        src={item.image !== 'no-photo.jpg' ? item.image : `https://source.unsplash.com/random/400x300/?pizza,${item.name}`}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400';
                                        }}
                                    />
                                    <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-bold text-gray-900 dark:text-white shadow transition-colors">
                                        ₹{item.price ? Number(item.price).toFixed(2) : '0.00'}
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
                    </div>
                )}
            </div>
        </div>
    );
}

export default PizzaMenu;
