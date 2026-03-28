import React from 'react';
import Rating from '../components/Rating';
import QuantityController from '../components/QuantityController';

function BurgerMenu() {

    const burgerVarieties = [
        {
            _id: 'burger1',
            name: 'Classic Cheeseburger',
            description: 'A juicy beef patty topped with melted cheddar cheese, fresh lettuce, tomato, and our secret sauce.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger2',
            name: 'Double Decker Burger',
            description: 'Two pure beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun.',
            price: 299,
            image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger3',
            name: 'BBQ Bacon Burger',
            description: 'Loaded with crispy bacon, tangy BBQ sauce, and onion rings over a thick beef patty.',
            price: 249,
            image: 'https://images.unsplash.com/photo-1594212202875-8eb3d4d3cc8f?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger4',
            name: 'Spicy Chicken Burger',
            description: 'Crispy fried chicken breast with spicy mayo, jalapeños, and fresh greens.',
            price: 219,
            image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger5',
            name: 'Veggie Supreme Burger',
            description: 'A wholesome plant-based patty served with vegan cheese, avocado, and fresh veggies.',
            price: 189,
            image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger6',
            name: 'Mushroom Swiss Burger',
            description: 'Savory sautéed mushrooms and creamy Swiss cheese atop a perfectly grilled patty.',
            price: 239,
            image: 'https://images.unsplash.com/photo-1563144883-9b8e1f062f68?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger7',
            name: 'Grilled Chicken Burger',
            description: 'Tender grilled chicken breast with garlic aioli, tomato, and lettuce.',
            price: 209,
            image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger8',
            name: 'Hawaiian Burger',
            description: 'A sweet and savory treat featuring grilled pineapple, teriyaki glaze, and ham.',
            price: 259,
            image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger9',
            name: 'Crispy Fish Burger',
            description: 'Golden fried fish fillet with tartar sauce and crunchy lettuce on a soft bun.',
            price: 229,
            image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger10',
            name: 'Texas Chili Burger',
            description: 'Hearty chili con carne poured over a beef patty with melted cheese and jalapeños.',
            price: 279,
            image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        },
        {
            _id: 'burger11',
            name: 'Truffle Burger',
            description: 'Gourmet burger infused with truffle oil, caramelized onions, and aged cheddar.',
            price: 349,
            image: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?w=500&auto=format&fit=crop&q=60',
            category: { name: 'Burgers' }
        }
    ];

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">Burger Varieties</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {burgerVarieties.map((item) => (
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

export default BurgerMenu;
