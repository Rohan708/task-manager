import { Request, Response } from "express";
import { registerUser } from "./auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await registerUser(email, password);

    return res.status(201).json({
      message: "User registered successfully",
      user
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message || "Registration failed"
    });
  }
};

import { loginUser } from "./auth.service";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const tokens = await loginUser(email, password);

    return res.status(200).json({
      message: "Login successful",
      ...tokens
    });
  } catch (error: any) {
    return res.status(401).json({
      message: error.message || "Login failed"
    });
  }
};

import { refreshAccessToken } from "./auth.service";

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token required" });
    }

    const accessToken = await refreshAccessToken(refreshToken);

    res.json({ accessToken });
  } catch {
    res.status(401).json({ message: "Invalid refresh token" });
  }
};


import { logoutUser } from "./auth.service";
import { AuthRequest } from "../../middlewares/auth.middleware";

export const logout = async (req: AuthRequest, res: Response) => {
  await logoutUser(req.userId!);
  res.json({ message: "Logged out successfully" });
};
