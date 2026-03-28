const Cart = require('../models/Cart');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id }).populate(
            'items.foodItem'
        );

        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items: [] });
        }

        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = async (req, res) => {
    try {
        const { foodItemId, qty } = req.body;

        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        }

        const itemIndex = cart.items.findIndex(
            (item) => item.foodItem.toString() === foodItemId
        );

        if (itemIndex > -1) {
            // Item exists in cart, update quantity
            cart.items[itemIndex].qty += Number(qty);
        } else {
            // Item does not exist, add to cart
            cart.items.push({ foodItem: foodItemId, qty: Number(qty) });
        }

        await cart.save();

        // Populate to return full item details
        const updatedCart = await Cart.findById(cart._id).populate('items.foodItem');
        res.json(updatedCart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update item quantity in cart
// @route   PUT /api/cart/update
// @access  Private
const updateCartItem = async (req, res) => {
    try {
        const { foodItemId, qty } = req.body;

        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            res.status(404);
            throw new Error('Cart not found');
        }

        const itemIndex = cart.items.findIndex(
            (item) => item.foodItem.toString() === foodItemId
        );

        if (itemIndex > -1) {
            cart.items[itemIndex].qty = Number(qty);
            await cart.save();
            const updatedCart = await Cart.findById(cart._id).populate('items.foodItem');
            res.json(updatedCart);
        } else {
            res.status(404);
            throw new Error('Item not in cart');
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:foodItemId
// @access  Private
const removeFromCart = async (req, res) => {
    try {
        const { foodItemId } = req.params;

        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            res.status(404);
            throw new Error('Cart not found');
        }

        cart.items = cart.items.filter(
            (item) => item.foodItem.toString() !== foodItemId
        );

        await cart.save();
        const updatedCart = await Cart.findById(cart._id).populate('items.foodItem');
        res.json(updatedCart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart/clear
// @access  Private
const clearCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            res.status(404);
            throw new Error('Cart not found');
        }

        cart.items = [];
        await cart.save();
        res.json({ message: 'Cart cleared' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
};
