import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Restaurants() {
    const navigate = useNavigate();

    const handleCuisineClick = (e, cuisine) => {
        e.preventDefault();
        e.stopPropagation();

        const c = cuisine.toLowerCase();
        if (c.includes('pizza')) navigate('/pizza');
        else if (c.includes('burger')) navigate('/burger');
        else if (c.includes('sushi')) navigate('/sushi');
        else if (c.includes('sandwich')) navigate('/sandwich');
        else if (c.includes('snack')) navigate('/snacks');
        else navigate('/menu');
    };

    const restaurants = [
        {
            _id: 'rest1',
            name: "The Pizzeria",
            image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60',
            rating: 4.9,
            deliveryTime: '20-30 min',
            cuisines: ['Pizza', 'Italian', 'Fast Food'],
        },
        {
            _id: 'rest2',
            name: "The Burger Joint",
            image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&auto=format&fit=crop&q=60',
            rating: 4.7,
            deliveryTime: '15-25 min',
            cuisines: ['Burgers', 'American', 'Fast Food'],
        },
        {
            _id: 'rest3',
            name: 'Sushi Palace',
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60',
            rating: 4.8,
            deliveryTime: '30-40 min',
            cuisines: ['Sushi', 'Japanese', 'Asian'],
        },
        {
            _id: 'rest4',
            name: 'Bake My Day',
            image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop&q=60',
            rating: 4.6,
            deliveryTime: '25-35 min',
            cuisines: ['Desserts', 'Bakery', 'Coffee'],
        },
        {
            _id: 'rest5',
            name: "Street Snacks Hub",
            image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=60',
            rating: 4.9,
            deliveryTime: '15-25 min',
            cuisines: ['Snacks', 'Indian', 'Street Food'],
        },
        {
            _id: 'rest6',
            name: 'Pasta Fresca',
            image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=60',
            rating: 4.7,
            deliveryTime: '35-45 min',
            cuisines: ['Italian', 'Pasta', 'Healthy'],
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Restaurants</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                    {restaurants.map((rest) => (
                        <div key={rest._id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
                            <Link to="/menu">
                                <div className="h-56 bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
                                    <img
                                        src={rest.image}
                                        alt={rest.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-bold text-gray-900 dark:text-white shadow flex items-center transition-colors">
                                        ⭐ {rest.rating}
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-primary-600 px-3 py-1 rounded-full text-xs font-bold text-white shadow">
                                        {rest.deliveryTime}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white truncate pr-4 transition-colors mb-2">{rest.name}</h3>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {rest.cuisines.map((cuisine, index) => (
                                            <span
                                                key={index}
                                                onClick={(e) => handleCuisineClick(e, cuisine)}
                                                className="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs px-2 py-1 rounded-full font-medium transition-colors cursor-pointer hover:bg-primary-200 dark:hover:bg-primary-800 relative z-10"
                                            >
                                                {cuisine}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center transition-colors">
                                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Free Delivery</span>
                                        <span className="text-sm text-primary-600 dark:text-primary-500 font-bold hover:underline">View Menu</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Restaurants;
