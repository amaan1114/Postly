import { Router } from "express";
import {
  GetCurrentUserController,
  RefreshAccessTokenController,
  SignInUserController,
  SignUpUserController,
} from "./user.controller.js";
import { authenticateUser } from "../../middlewares/authenticateUser.js";

const userRouter = Router();

userRouter.post("/signup", SignUpUserController);
userRouter.post("/signin", SignInUserController);
userRouter.post("/refresh", RefreshAccessTokenController);
userRouter.get("/me", authenticateUser, GetCurrentUserController);

export default userRouter;