import React from 'react';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';

function SushiMenu() {

    const sushiVarieties = [
        {
            _id: 'sushi1',
            name: 'Salmon Nigiri',
            description: 'Fresh slice of premium salmon over pressed vinegared rice.',
            price: 129,
            image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        },
        {
            _id: 'sushi2',
            name: 'Spicy Tuna Roll',
            description: 'A classic roll with spicy tuna, cucumber, and a sprinkle of sesame seeds.',
            price: 249,
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        },
        {
            _id: 'sushi3',
            name: 'Dragon Roll',
            description: 'Eel and cucumber topped with thin slices of avocado and eel sauce.',
            price: 349,
            image: 'https://images.unsplash.com/photo-1563612116625-3012372fcec4?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        },
        {
            _id: 'sushi4',
            name: 'California Roll',
            description: 'Inside-out roll containing cucumber, crab meat or imitation crab, and avocado.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        },
        {
            _id: 'sushi5',
            name: 'Rainbow Roll',
            description: 'Assorted fish and avocado layered over a California roll.',
            price: 399,
            image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        },
        {
            _id: 'sushi6',
            name: 'Vegetable Maki',
            description: 'Refreshing cucumber, avocado, and pickled radish wrapped in nori and rice.',
            price: 149,
            image: 'https://images.unsplash.com/photo-1562436260-8c9216eeb703?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sushi' }
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Sushi Varieties</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {sushiVarieties.map((item) => (
                        <div key={item._id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all duration-300">
                            <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-bold text-gray-900 dark:text-white shadow transition-colors">
                                    ₹{item.price}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate pr-4 transition-colors">{item.name}</h3>
                                </div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs px-2 py-1 rounded-full font-medium transition-colors">
                                        {item.category.name}
                                    </span>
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
            </div>
        </div>
    );
}

export default SushiMenu;
