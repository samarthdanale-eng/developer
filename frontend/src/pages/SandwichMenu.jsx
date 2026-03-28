import React from 'react';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';
import veggieDelightImg from '../assets/food/veggie_delight_sandwich.png';
import cheeseSandwichImg from '../assets/food/cheese_sandwich.png';
import cheeseGrilledImg from '../assets/food/cheese_grilled_sandwich.png';
import mushroomCornImg from '../assets/food/mushroom_corn_grilled_sandwich.png';
import paneerGrilledImg from '../assets/food/paneer_grilled_sandwich.png';

function SandwichMenu() {

    const sandwichVarieties = [
        {
            _id: 'sandwich1',
            name: 'Club Sandwich',
            description: 'Triple-decker sandwich with chicken, bacon, lettuce, tomato, and mayo.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich2',
            name: 'Grilled Cheese',
            description: 'Classic toasted sandwich loaded with melted cheddar and mozzarella cheese.',
            price: 149,
            image: 'https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich3',
            name: 'BLT',
            description: 'Crispy bacon, fresh lettuce, and ripe tomatoes on toasted artisanal bread.',
            price: 179,
            image: 'https://images.unsplash.com/photo-1619096252214-ef06c45683e3?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich4',
            name: 'Veggie Delight',
            description: 'Fresh cucumber, bell peppers, tomatoes, and hummus on multigrain bread.',
            price: 159,
            image: veggieDelightImg,
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich5',
            name: 'Cheese Sandwich',
            description: 'Slices of soft white bread generously filled with grated processed cheese and a sprinkle of chaat masala.',
            price: 89,
            image: cheeseSandwichImg,
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich6',
            name: 'Cheese Grilled Sandwich',
            description: 'Perfectly toasted, crispy golden-brown bread with melted gooey cheese oozing out, sliced into triangles.',
            price: 129,
            image: cheeseGrilledImg,
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich7',
            name: 'Mushroom Corn Grilled Sandwich',
            description: 'Crispy grilled bread stuffed with a creamy, cheesy filling of sautéed mushrooms and sweet corn kernels.',
            price: 159,
            image: mushroomCornImg,
            category: { name: 'Sandwich' }
        },
        {
            _id: 'sandwich8',
            name: 'Paneer Grilled Sandwich',
            description: 'Golden, crispy grilled bread loaded with a spicy, vibrant filling of crumbled paneer, onions, and bell peppers.',
            price: 179,
            image: paneerGrilledImg,
            category: { name: 'Sandwich' }
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Sandwich Varieties</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {sandwichVarieties.map((item) => (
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

export default SandwichMenu;
