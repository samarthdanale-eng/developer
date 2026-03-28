import React from 'react';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';
import frenchFriesImg from '../assets/food/french_fries.jpg';
import alooTikkiImg from '../assets/food/aloo_tikki.png';
import spicyKachoriImg from '../assets/food/spicy_kachori.png';
import dhoklaImg from '../assets/food/dhokla.png';
import fafdaImg from '../assets/food/fafda.png';

function SnacksMenu() {

    const snacksVarieties = [
        {
            _id: 'snack1',
            name: 'French Fries',
            description: 'Crispy golden potato fries served with ketchup and mayo.',
            price: 99,
            image: frenchFriesImg,
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack2',
            name: 'Onion Rings',
            description: 'Batter-fried sweet onion rings, perfect crisp and flavor.',
            price: 129,
            image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack3',
            name: 'Chicken Nuggets',
            description: 'Tender chicken breast pieces coated in a crispy seasoned breading.',
            price: 159,
            image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack4',
            name: 'Nachos Supreme',
            description: 'Loaded nachos with melted cheese, jalapeños, salsa, and sour cream.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack5',
            name: 'Aloo Tikki',
            description: 'Golden, crispy, pan-fried potato patties mixed with aromatic spices. Served with sweet tamarind and spicy green chutney.',
            price: 109,
            image: alooTikkiImg,
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack6',
            name: 'Samosa Chat',
            description: 'Crispy samosa served with tangy tamarind chutney, mint chutney and yogurt.',
            price: 119,
            image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack7',
            name: 'Spicy Kachori',
            description: 'Deep-fried, flaky, round pastries stuffed with a savory, spiced lentil mixture. Served with assorted chutneys.',
            price: 139,
            image: spicyKachoriImg,
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack8',
            name: 'Dhokla',
            description: 'Soft, spongy, vibrant yellow steamed gram flour snack. Garnished with mustard seeds and grated coconut.',
            price: 149,
            image: dhoklaImg,
            category: { name: 'Snacks' }
        },
        {
            _id: 'snack9',
            name: 'Fafda',
            description: 'Crispy, yellow, sweet-and-spicy chickpea flour ribbons. Served traditionally with fried green chilies and papaya sambharo.',
            price: 129,
            image: fafdaImg,
            category: { name: 'Snacks' }
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Delicious Snacks</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {snacksVarieties.map((item) => (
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

export default SnacksMenu;
