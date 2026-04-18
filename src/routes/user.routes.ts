import { Router } from "express";
import {
  getUsers,
  getSelectedUser,
  getUsersQuery,
} from "../controllers/user.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", getUsers);

router.get("/profile/:id", authenticate, getSelectedUser);

router.get("/profileQuery", authenticate, getUsersQuery);

router.get("/error", (req, res, next) => {
  const error = new Error("Test error");
  (error as any).status = 400;
  next(error);
});

export default router;
