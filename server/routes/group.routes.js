const express = require('express');
const router = express.Router();
const groupController = require('../controllers/group.controller');
const { validate } = require('../middlewares/validation.middleware');
const { createGroupSchema } = require('../utils/validators/group.validator');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');

router.post(
  '/',
  authMiddleware,
  roleMiddleware(['OWNER']),
  validate(createGroupSchema),
  groupController.createGroup
);
router.get('/', groupController.getGroups);
router.get('/:id', groupController.getGroupById);
router.put(
  '/:id',
  authMiddleware,
  roleMiddleware(['OWNER']),
  groupController.updateGroup
);
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['OWNER']),
  groupController.deleteGroup
);

router.post(
  '/:id/request-join',
  authMiddleware,
  groupController.requestToJoinGroup
);

router.post(
    '/:id/approve/:userId',
    authMiddleware,
    roleMiddleware(['OWNER']),
    groupController.approveJoinRequest
);

router.post(
    '/:id/reject/:userId',
    authMiddleware,
    roleMiddleware(['OWNER']),
    groupController.rejectJoinRequest
);

module.exports = router;
