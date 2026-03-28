import React from 'react';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';
import mangoSmoothieImg from '../assets/food/mango_smoothie.png';
import vanillaShakeImg from '../assets/food/vanilla_shake.png';
import chickooShakeImg from '../assets/food/chickoo_shake.png';
import coldCoffeeShakeImg from '../assets/food/cold_coffee_shake.png';

function DrinksMenu() {

    const drinksVarieties = [
        {
            _id: 'drink1',
            name: 'Classic Mojito',
            description: 'Refreshing blend of mint, lime, sugar, and soda water.',
            price: 149,
            image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink2',
            name: 'Iced Coffee',
            description: 'Chilled coffee served over cold ice and a splash of milk.',
            price: 129,
            image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink3',
            name: 'Mango Smoothie',
            description: 'A creamy and rich blend of fresh seasonal mangoes and yogurt.',
            price: 159,
            image: mangoSmoothieImg,
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink4',
            name: 'Fresh Orange Juice',
            description: 'Freshly squeezed sweet oranges packed with Vitamin C and taste.',
            price: 119,
            image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink5',
            name: 'Peach Sweet Tea',
            description: 'Southern-style sweet tea infused with natural peach flavoring.',
            price: 99,
            image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink6',
            name: 'Strawberry Milkshake',
            description: 'Thick and creamy milkshake made with real vanilla ice cream and fresh strawberries.',
            price: 169,
            image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink7',
            name: 'Vanilla Shake',
            description: 'Thick, creamy, and smooth classic vanilla milkshake. Topped with whipped cream.',
            price: 129,
            image: vanillaShakeImg,
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink8',
            name: 'Chickoo Shake',
            description: 'A creamy, delicious milkshake made with fresh chickoo (sapota) and a hint of dates.',
            price: 139,
            image: chickooShakeImg,
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink9',
            name: 'Cold Coffee Shake',
            description: 'Rich, frothy, and creamy blended iced coffee, drizzled with chocolate syrup.',
            price: 149,
            image: coldCoffeeShakeImg,
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink10',
            name: 'Pineapple Milk Shake',
            description: 'A refreshing, creamy blended drink made with sweet pineapple and milk.',
            price: 159,
            image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        },
        {
            _id: 'drink11',
            name: 'Kesar Pista Milk Shake',
            description: 'A luxurious, creamy shake infused with exquisite saffron and topped with chopped pistachios.',
            price: 179,
            image: 'https://images.unsplash.com/photo-1589531398862-23c3167b0744?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Drinks' }
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Refreshing Drinks</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {drinksVarieties.map((item) => (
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

export default DrinksMenu;
