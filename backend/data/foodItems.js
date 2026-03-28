const foodItems = [
    {
        name: "Margherita Pizza",
        description: "Classic pizza with San Marzano tomatoes, fresh mozzarella, basil, and extra virgin olive oil.",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 0, // Will map to Pizza
        restaurantIndex: 0 // Will map to Luigi's
    },
    {
        name: "Pepperoni Pizza",
        description: "Tomato sauce, mozzarella, and a generous layer of spicy pepperoni.",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 0,
        restaurantIndex: 0
    },
    {
        name: "Classic Smash Burger",
        description: "Double beef patty, American cheese, lettuce, tomato, and house sauce on a brioche bun.",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 1, // Burgers
        restaurantIndex: 1 // Burger Joint
    },
    {
        name: "Spicy Chicken Sandwich",
        description: "Crispy fried chicken breast, spicy mayo, pickles, on a toasted bun.",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 1,
        restaurantIndex: 1
    },
    {
        name: "Dragon Roll",
        description: "Eel, cucumber inside, topped with sliced avocado and eel sauce.",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 2, // Sushi
        restaurantIndex: 2 // Sushi Master
    },
    {
        name: "Spicy Tuna Roll",
        description: "Fresh tuna mixed with spicy mayo and cucumber.",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 2,
        restaurantIndex: 2
    },
    {
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten chocolate center, served with vanilla bean ice cream.",
        price: 7.99,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 3, // Desserts
        restaurantIndex: 0
    },
    {
        name: "Tiramisu",
        description: "Classic Italian dessert made with ladyfingers, espresso, mascarpone, and cocoa.",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1571115177098-24deebba8151?w=500&auto=format&fit=crop&q=60",
        categoryIndex: 3,
        restaurantIndex: 0
    }
];

module.exports = foodItems;
