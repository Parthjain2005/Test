const Razorpay = require('razorpay');
const crypto = require('crypto');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const createOrder = async (groupId, userId) => {
  const membership = await prisma.membership.findFirst({
    where: {
      groupId,
      userId,
      status: 'APPROVED',
    },
    include: {
      group: true,
    },
  });

  if (!membership) {
    throw new Error('Membership not found or not approved.');
  }

  const options = {
    amount: membership.group.pricePerSlot * 100, // amount in the smallest currency unit
    currency: 'INR',
    receipt: `receipt_order_${membership.id}`,
  };

  const order = await razorpay.orders.create(options);

  await prisma.payment.create({
    data: {
      membership: {
        connect: {
          id: membership.id,
        },
      },
      razorpayOrderId: order.id,
      amount: membership.group.pricePerSlot,
    },
  });

  return order;
};

const handleWebhook = async (payload, signature) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const shasum = crypto.createHmac('sha256', secret);
  shasum.update(JSON.stringify(payload));
  const digest = shasum.digest('hex');

  if (digest !== signature) {
    throw new Error('Invalid signature.');
  }

  const { event, payload: { payment: { entity: payment } } } = payload;

  if (event === 'payment.captured') {
    const razorpayOrderId = payment.order_id;
    const paymentRecord = await prisma.payment.findFirst({
      where: {
        razorpayOrderId,
      },
    });

    if (paymentRecord) {
      await prisma.payment.update({
        where: {
          id: paymentRecord.id,
        },
        data: {
          status: 'SUCCESS',
          razorpayPaymentId: payment.id,
          razorpaySignature: signature,
        },
      });
    }
  }
};

module.exports = {
  createOrder,
  handleWebhook,
};
