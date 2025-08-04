const express = require('express');
const {
  getAllTours,
  getTour,
  createTours,
  updateTour,
  deleteTour,
  getTourStats,
  monthlyPlan,
} = require('../controllers/tourController');

const {
  protectRoutes,
  restrictTo,
} = require('./../middlewares/authorizationMW');

const router = express.Router();

// router.param('id', checkID);

router.get('/', protectRoutes, getAllTours);
router.post('/', createTours);
router.get('/tour-stats', getTourStats);
router.get('/monthly-plan/:year', monthlyPlan);
router.get('/:id', getTour);
router.patch('/:id', updateTour);
router.delete(
  '/:id',
  protectRoutes,
  restrictTo('admin', 'lead-guide'),
  deleteTour
);

module.exports = router;
