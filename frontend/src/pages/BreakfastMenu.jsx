import React from 'react';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';
import pohaImg from '../assets/food/poha.png';
import idliSambarImg from '../assets/food/idli_sambar.png';
import choleBhatureImg from '../assets/food/chole_bhature.png';
import upmaImg from '../assets/food/upma.png';
import masalaDosaImg from '../assets/food/masala_dosa.png';
import alooParathaImg from '../assets/food/aloo_paratha.png';
import meduWadaImg from '../assets/food/medu_wada.png';
import batataWadaImg from '../assets/food/batata_wada.png';
import pineappleSheeraImg from '../assets/food/pineapple_sheera.png';
import sabudanaKhichadiImg from '../assets/food/sabudana_khichadi.png';
import onionUttapamImg from '../assets/food/onion_uttapam.png';

function BreakfastMenu() {

    const breakfastVarieties = [
        {
            _id: 'breakfast1',
            name: 'Masala Dosa',
            description: 'Crispy rice and lentil crepe served with spicy potato filling, sambar, and coconut chutney.',
            price: 149,
            image: masalaDosaImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast2',
            name: 'Idli Sambar',
            description: 'Soft and fluffy steamed rice cakes served with flavorful lentil soup and fresh chutneys.',
            price: 119,
            image: idliSambarImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast3',
            name: 'Aloo Paratha',
            description: 'Whole wheat flatbread stuffed with spiced mashed potatoes, served with butter, pickle, and curd.',
            price: 129,
            image: alooParathaImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast4',
            name: 'Poha',
            description: 'Light and fluffy flattened rice cooked with onions, peanuts, mustard seeds, and fresh coriander.',
            price: 99,
            image: pohaImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast5',
            name: 'Chole Bhature',
            description: 'Spicy and tangy chickpea curry served with hot, fluffy fried bread and onions.',
            price: 179,
            image: choleBhatureImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast6',
            name: 'Upma',
            description: 'Savory semolina porridge cooked with vegetables, curry leaves, and crunchy peanuts.',
            price: 109,
            image: upmaImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast7',
            name: 'Medu Wada',
            description: 'Crispy deep-fried savory dough nuts made from urad dal, served with sambar and coconut chutney.',
            price: 89,
            image: meduWadaImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast8',
            name: 'Batata Wada',
            description: 'Spiced mashed potato balls dipped in chickpea batter and deep-fried to golden perfection.',
            price: 69,
            image: batataWadaImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast9',
            name: 'Pineapple Sheera',
            description: 'Sweet, melt-in-the-mouth semolina dessert flavored with ghee, saffron, and fresh pineapple chunks.',
            price: 119,
            image: pineappleSheeraImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast10',
            name: 'Sabudana Khichadi',
            description: 'A traditional fasting dish made with tapioca pearls, roasted peanuts, potatoes, and mild spices.',
            price: 139,
            image: sabudanaKhichadiImg,
            category: { name: 'Breakfast' }
        },
        {
            _id: 'breakfast11',
            name: 'Onion Uttapam',
            description: 'Thick savory pancake made from dosa batter, topped generously with finely chopped onions and cilantro.',
            price: 129,
            image: onionUttapamImg,
            category: { name: 'Breakfast' }
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Hearty Breakfast</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {breakfastVarieties.map((item) => (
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

export default BreakfastMenu;
