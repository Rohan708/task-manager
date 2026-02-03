import bcrypt from "bcrypt";
import prisma from "../../config/prisma";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt";


const SALT_ROUNDS = 10;

export const registerUser = async (email: string, password: string) => {
  // 1. Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // 3. Create user
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword
    },
    select: {
      id: true,
      email: true,
      createdAt: true
    }

    

  });

  

  return user;
};


export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  // store refresh token in DB
  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken }
  });

  return {
    accessToken,
    refreshToken
  };
};

import jwt from "jsonwebtoken";

const REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET || "refresh_secret";
const ACCESS_TOKEN_SECRET = process.env.JWT_ACCESS_SECRET || "access_secret";

export const refreshAccessToken = async (refreshToken: string) => {
  const payload = jwt.verify(
    refreshToken,
    REFRESH_TOKEN_SECRET
  ) as { userId: string };

  const user = await prisma.user.findUnique({
    where: { id: payload.userId }
  });

  if (!user || user.refreshToken !== refreshToken) {
    throw new Error("Invalid refresh token");
  }

  const newAccessToken = jwt.sign(
    { userId: user.id },
    ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" }
  );

  return newAccessToken;
};

export const logoutUser = async (userId: string) => {
  await prisma.user.update({
    where: { id: userId },
    data: { refreshToken: null }
  });
};
