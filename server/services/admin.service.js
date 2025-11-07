const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getListings = async () => {
  return prisma.group.findMany({
    where: {
      status: 'PENDING',
    },
  });
};

const validateListing = async (id) => {
  return prisma.group.update({
    where: {
      id,
    },
    data: {
      status: 'APPROVED',
    },
  });
};

const rejectListing = async (id) => {
  return prisma.group.update({
    where: {
      id,
    },
    data: {
      status: 'REJECTED',
    },
  });
};

module.exports = {
  getListings,
  validateListing,
  rejectListing,
};
