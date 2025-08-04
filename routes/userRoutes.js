const express = require('express');
const router = express.Router();

const {
  getUser,
  getallUsers,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

const {
  signUp,
  login,
  forgotPassword,
  resetPassword,
  updatePassword,
  updateMe,
  deleteMe,
} = require('./../controllers/authController');
const { protectRoutes } = require('./../middlewares/authorizationMW');
const { validateUser } = require('./../middlewares/userValidationMW');

router.post('/signup', validateUser, signUp);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.patch('/update-password', protectRoutes, updatePassword);
router.patch('/updateMe', protectRoutes, updateMe);
router.delete('/deleteMe', protectRoutes, deleteMe);

router.get('/', getallUsers);
router.post('/', createUser);

router.patch('/reset-password/:token', resetPassword);

router.get('/:id', getUser);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
