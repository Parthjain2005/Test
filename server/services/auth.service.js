const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const generateAccessToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: '15m',
  });
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: '7d',
  });
};

const register = async (email, password) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('User with this email already exists.');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  const verificationToken = jwt.sign({ id: user.id }, process.env.JWT_VERIFICATION_SECRET, {
    expiresIn: '1d',
  });

  // In a production environment, you would send an email with this link
  console.log(`Verification link: ${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`);
};

const verifyEmail = async (token) => {
  try {
    const { id } = jwt.verify(token, process.env.JWT_VERIFICATION_SECRET);
    await prisma.user.update({
      where: { id },
      data: { isVerified: true },
    });
  } catch (error) {
    throw new Error('Invalid or expired verification token.');
  }
};

const login = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials.');
  }

  if (!user.isVerified) {
    throw new Error('Please verify your email before logging in.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Invalid credentials.');
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  return { accessToken, refreshToken };
};

const refreshToken = async (token) => {
  try {
    const { id } = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new Error('Invalid refresh token.');
    }
    const accessToken = generateAccessToken(user);
    return { accessToken };
  } catch (error) {
    throw new Error('Invalid or expired refresh token.');
  }
};

const forgotPassword = async (email) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Don't reveal that the user doesn't exist
      return;
    }

    const resetToken = jwt.sign({ id: user.id }, process.env.JWT_RESET_SECRET, {
      expiresIn: '1h',
    });

    // In a production environment, you would send an email with this link
    console.log(`Password reset link: ${process.env.CLIENT_URL}/reset-password?token=${resetToken}`);
  };

  const resetPassword = async (token, password) => {
    try {
      const { id } = jwt.verify(token, process.env.JWT_RESET_SECRET);
      const hashedPassword = await bcrypt.hash(password, 10);
      await prisma.user.update({
        where: { id },
        data: { password: hashedPassword },
      });
    } catch (error) {
      throw new Error('Invalid or expired password reset token.');
    }
  };

module.exports = {
  register,
  verifyEmail,
  login,
  refreshToken,
  forgotPassword,
  resetPassword,
};
