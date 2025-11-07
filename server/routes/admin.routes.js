const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');

router.get(
  '/listings',
  authMiddleware,
  roleMiddleware(['ADMIN']),
  adminController.getListings
);
router.post(
  '/validate/:id',
  authMiddleware,
  roleMiddleware(['ADMIN']),
  adminController.validateListing
);
router.post(
  '/reject/:id',
  authMiddleware,
  roleMiddleware(['ADMIN']),
  adminController.rejectListing
);

module.exports = router;
