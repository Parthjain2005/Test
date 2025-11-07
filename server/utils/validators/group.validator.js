const Joi = require('joi');

const createGroupSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  slots: Joi.number().integer().min(1).required(),
  pricePerSlot: Joi.number().min(0).required(),
  proofOfOwnership: Joi.string().required(),
});

module.exports = {
  createGroupSchema,
};
