const groupService = require('../services/group.service');

const createGroup = async (req, res, next) => {
  try {
    const { name, description, slots, pricePerSlot, proofOfOwnership } = req.body;
    const ownerId = req.user.id;
    const group = await groupService.createGroup({
      name,
      description,
      slots,
      pricePerSlot,
      proofOfOwnership,
      ownerId,
    });
    res.status(201).json(group);
  } catch (error) {
    next(error);
  }
};

const getGroups = async (req, res, next) => {
  try {
    const groups = await groupService.getGroups();
    res.status(200).json(groups);
  } catch (error) {
    next(error);
  }
};

const getGroupById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const group = await groupService.getGroupById(id);
    res.status(200).json(group);
  } catch (error) {
    next(error);
  }
};

const updateGroup = async (req, res, next) => {
  try {
    const { id } = req.params;
    const group = await groupService.updateGroup(id, req.body);
    res.status(200).json(group);
  } catch (error) {
    next(error);
  }
};

const deleteGroup = async (req, res, next) => {
  try {
    const { id } = req.params;
    await groupService.deleteGroup(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const requestToJoinGroup = async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      await groupService.requestToJoinGroup(id, userId);
      res.status(200).json({ message: 'Request to join group sent successfully.' });
    } catch (error) {
      next(error);
    }
  };

  const approveJoinRequest = async (req, res, next) => {
    try {
      const { id, userId } = req.params;
      await groupService.approveJoinRequest(id, userId, req.user.id);
      res.status(200).json({ message: 'Join request approved successfully.' });
    } catch (error) {
      next(error);
    }
  };

  const rejectJoinRequest = async (req, res, next) => {
    try {
      const { id, userId } = req.params;
      await groupService.rejectJoinRequest(id, userId, req.user.id);
      res.status(200).json({ message: 'Join request rejected successfully.' });
    } catch (error) {
      next(error);
    }
  };

module.exports = {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
  requestToJoinGroup,
  approveJoinRequest,
  rejectJoinRequest,
};
