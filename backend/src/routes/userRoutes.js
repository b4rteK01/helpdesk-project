const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');
const adminMiddleware = require('../middleware/adminMiddleware');

router.post(
    '/change-password',
    authMiddleware,
    userController.changePassword
);

router.delete(
    '/me',
    authMiddleware,
    userController.deleteMe
);

router.get(
    '/',
    authMiddleware,
    adminMiddleware,
    userController.getAllUsers
);

router.delete(
    '/:id',
    authMiddleware,
    adminMiddleware,
    userController.deleteUser
);

router.put(
    '/:id/password',
    authMiddleware,
    adminMiddleware,
    userController.changeUserPassword
);

module.exports = router;
