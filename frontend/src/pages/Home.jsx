import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    const categories = [
        { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60' },
        { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60' },
        { name: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60' },
        { name: 'Sandwich', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60' },
        { name: 'Snacks', image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=500&auto=format&fit=crop&q=60' },
        { name: 'Drinks', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&auto=format&fit=crop&q=60' },
        { name: 'Breakfast', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=500&auto=format&fit=crop&q=60' },
    ];

    return (
        <div className="bg-white dark:bg-gray-950 transition-colors duration-300">
            {/* Hero section */}
            <div className="relative bg-gray-900 h-[600px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80"
                        alt="Food background"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl drop-shadow-lg">
                        <span className="block mb-2">Welcome</span>
                        <span className="block text-primary-400">Shreya Food Corner</span>
                    </h1>

                </div>
            </div>

            {/* Featured section placeholder */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Popular Categories</h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((category) => {
                        let linkPath = '/menu';
                        if (category.name === 'Pizza') linkPath = '/pizza';
                        if (category.name === 'Burgers') linkPath = '/burger';
                        if (category.name === 'Sushi') linkPath = '/sushi';
                        if (category.name === 'Sandwich') linkPath = '/sandwich';
                        if (category.name === 'Snacks') linkPath = '/snacks';
                        if (category.name === 'Drinks') linkPath = '/drinks';
                        if (category.name === 'Breakfast') linkPath = '/breakfast';

                        return (
                            <Link
                                to={linkPath}
                                key={category.name}
                                className="relative bg-gray-100 dark:bg-gray-900 rounded-2xl h-40 flex items-center justify-center overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all"
                            >
                                <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
                                <span className="relative text-2xl font-bold text-white tracking-wide">
                                    {category.name}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Home;
