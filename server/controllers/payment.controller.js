const paymentService = require('../services/payment.service');

const createOrder = async (req, res, next) => {
  try {
    const { groupId } = req.body;
    const userId = req.user.id;
    const order = await paymentService.createOrder(groupId, userId);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const handleWebhook = async (req, res, next) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    await paymentService.handleWebhook(req.body, signature);
    res.status(200).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  handleWebhook,
};
