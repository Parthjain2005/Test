const disputeService = require('../services/dispute.service');

const createDispute = async (req, res, next) => {
  try {
    const { againstId, groupId, reason } = req.body;
    const initiatorId = req.user.id;
    const dispute = await disputeService.createDispute({
      initiatorId,
      againstId,
      groupId,
      reason,
    });
    res.status(201).json(dispute);
  } catch (error) {
    next(error);
  }
};

const getDisputeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dispute = await disputeService.getDisputeById(id);
    res.status(200).json(dispute);
  } catch (error) {
    next(error);
  }
};

const resolveDispute = async (req, res, next) => {
  try {
    const { id } = req.params;
    await disputeService.resolveDispute(id);
    res.status(200).json({ message: 'Dispute resolved successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createDispute,
  getDisputeById,
  resolveDispute,
};
