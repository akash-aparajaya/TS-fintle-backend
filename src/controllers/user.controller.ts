import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service";

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({
      message: "Users retrieved",
      users,
    });
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const getSelectedUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.params.id as string;
    console.log("User ID from URL:", userId);
    const user = await userService.getSelectedUser(userId);
    res.status(200).json({
      message: "User retrieved",
      user,
    });
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const getUsersQuery = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.query.id as string;
    console.log("User ID from URL:", userId);
    const user = await userService.getSelectedUser(userId);
    res.status(200).json({
      message: "User retrieved",
      user,
    });
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};
