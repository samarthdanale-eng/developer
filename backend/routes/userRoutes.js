const express = require('express');
const router = express.Router();
const {
    getUsers,
    getUserById,
    updateUserProfile,
    deleteUser
} = require('../controllers/userController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, admin, getUsers);

router.route('/profile')
    .put(protect, updateUserProfile);

router.route('/:id')
    .get(protect, admin, getUserById)
    .delete(protect, admin, deleteUser);

module.exports = router;
