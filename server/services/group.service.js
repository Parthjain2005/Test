const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { createNotification } = require('./notification.service');

const createGroup = async (groupData) => {
  const { name, description, slots, pricePerSlot, proofOfOwnership, ownerId } = groupData;
  return prisma.group.create({
    data: {
      name,
      description,
      slots,
      pricePerSlot,
      proofOfOwnership,
      owner: {
        connect: {
          id: ownerId,
        },
      },
    },
  });
};

const getGroups = async () => {
  return prisma.group.findMany({
    where: {
      status: 'APPROVED',
    },
  });
};

const getGroupById = async (id) => {
  return prisma.group.findUnique({
    where: {
      id,
    },
    include: {
      owner: true,
      members: {
        include: {
          user: true,
        },
      },
    },
  });
};

const updateGroup = async (id, groupData) => {
  return prisma.group.update({
    where: {
      id,
    },
    data: groupData,
  });
};

const deleteGroup = async (id) => {
  return prisma.group.delete({
    where: {
      id,
    },
  });
};

const requestToJoinGroup = async (groupId, userId) => {
    const group = await prisma.group.findUnique({
      where: {
        id: groupId,
      },
    });

    if (!group) {
      throw new Error('Group not found.');
    }

    if (group.slotsFilled >= group.slots) {
      throw new Error('Group is full.');
    }

    const existingMembership = await prisma.membership.findFirst({
      where: {
        groupId,
        userId,
      },
    });

    if (existingMembership) {
      throw new Error('You have already requested to join this group.');
    }

    return prisma.membership.create({
      data: {
        group: {
          connect: {
            id: groupId,
          },
        },
        user: {
          connect: {
            id: userId,
          },
        },
      },
    });
  };

  const approveJoinRequest = async (groupId, userId, ownerId) => {
    const group = await prisma.group.findUnique({
      where: {
        id: groupId,
      },
    });

    if (!group || group.ownerId !== ownerId) {
      throw new Error('You are not the owner of this group.');
    }

    if (group.slotsFilled >= group.slots) {
      throw new Error('Group is full.');
    }

    await prisma.membership.updateMany({
      where: {
        groupId,
        userId,
      },
      data: {
        status: 'APPROVED',
      },
    });

    await createNotification(userId, `Your request to join ${group.name} has been approved.`);

    return prisma.group.update({
      where: {
        id: groupId,
      },
      data: {
        slotsFilled: {
          increment: 1,
        },
      },
    });
  };

  const rejectJoinRequest = async (groupId, userId, ownerId) => {
    const group = await prisma.group.findUnique({
      where: {
        id: groupId,
      },
    });

    if (!group || group.ownerId !== ownerId) {
      throw new Error('You are not the owner of this group.');
    }

    await createNotification(userId, `Your request to join ${group.name} has been rejected.`);

    return prisma.membership.updateMany({
      where: {
        groupId,
        userId,
      },
      data: {
        status: 'REJECTED',
      },
    });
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
