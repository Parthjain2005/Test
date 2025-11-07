const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getNotifications = async (userId) => {
  return prisma.notification.findMany({
    where: {
      userId,
    },
  });
};

const markAsRead = async (id) => {
  return prisma.notification.update({
    where: {
      id,
    },
    data: {
      isRead: true,
    },
  });
};

const createNotification = async (userId, message) => {
    return prisma.notification.create({
      data: {
        user: {
          connect: {
            id: userId,
          },
        },
        message,
      },
    });
  };

module.exports = {
  getNotifications,
  markAsRead,
  createNotification
};
