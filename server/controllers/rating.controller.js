const ratingService = require('../services/rating.service');

const createRating = async (req, res, next) => {
  try {
    const { rateeId, groupId, rating, comment } = req.body;
    const raterId = req.user.id;
    const newRating = await ratingService.createRating({
      raterId,
      rateeId,
      groupId,
      rating,
      comment,
    });
    res.status(201).json(newRating);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRating,
};
