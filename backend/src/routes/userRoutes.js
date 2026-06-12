const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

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

module.exports = router;
