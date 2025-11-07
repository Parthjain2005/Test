const express = require('express');
const router = express.Router();
const disputeController = require('../controllers/dispute.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, disputeController.createDispute);
router.get('/:id', authMiddleware, disputeController.getDisputeById);
router.post(
  '/:id/resolve',
  authMiddleware,
  disputeController.resolveDispute
);

module.exports = router;
