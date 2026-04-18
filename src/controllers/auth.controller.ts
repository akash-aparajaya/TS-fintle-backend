import { Request, Response } from "express";
import {
  registerService,
  loginService,
  refreshService,
} from "../services/auth.service";
import { RegisterInput, LoginInput } from "../types/auth.types";
import * as sanitize from "../utils/sanitize";

// REGISTER
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const cleanBody: RegisterInput = sanitize.sanitizeInput(req.body);

    const result = await registerService(cleanBody);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });

  } catch (e: any) {
    res.status(400).json({
      success: false,
      message: e.message || "Something went wrong",
    });
  }
};
// LOGIN
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const cleanBody = sanitize.sanitizeInput(req.body);
    const { email, password } = cleanBody;
    const data = await loginService({ email, password });

    res.status(200).json({
      success: true,
      message: "Login successful",
      data,
    });
  } catch (e: any) {
    res.status(401).json({ success: false, message: e.message });
  }
};

// REFRESH TOKEN
export const refreshToken = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { token }: { token: string } = req.body;

    const accessToken = await refreshService(token);

    res.status(200).json({ accessToken });
  } catch {
    res.status(403).json({ message: "Invalid refresh token" });
  }
};

// LOGOUT
export const logout = async (_req: Request, res: Response): Promise<void> => {
  res.status(200).json({ message: "Logged out successfully" });
};
