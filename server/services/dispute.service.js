const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createDispute = async (disputeData) => {
  const { initiatorId, againstId, groupId, reason } = disputeData;
  return prisma.dispute.create({
    data: {
      initiator: {
        connect: {
          id: initiatorId,
        },
      },
      against: {
        connect: {
          id: againstId,
        },
      },
      group: {
        connect: {
          id: groupId,
        },
      },
      reason,
    },
  });
};

const getDisputeById = async (id) => {
  return prisma.dispute.findUnique({
    where: {
      id,
    },
    include: {
      initiator: true,
      against: true,
      group: true,
    },
  });
};

const resolveDispute = async (id) => {
  return prisma.dispute.update({
    where: {
      id,
    },
    data: {
      status: 'RESOLVED',
    },
  });
};

module.exports = {
  createDispute,
  getDisputeById,
  resolveDispute,
};
