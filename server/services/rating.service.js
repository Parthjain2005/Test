const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createRating = async (ratingData) => {
  const { raterId, rateeId, groupId, rating, comment } = ratingData;
  return prisma.rating.create({
    data: {
      rater: {
        connect: {
          id: raterId,
        },
      },
      ratee: {
        connect: {
          id: rateeId,
        },
      },
      group: {
        connect: {
          id: groupId,
        },
      },
      rating,
      comment,
    },
  });
};

module.exports = {
  createRating,
};
