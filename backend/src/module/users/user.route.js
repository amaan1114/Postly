import { Router } from "express";
import {
  GetCurrentUserController,
  RefreshAccessTokenController,
  SignOutUserController,
  SignInUserController,
  SignUpUserController,
} from "./user.controller.js";
import { authenticateUser } from "../../middlewares/authenticateUser.js";

const userRouter = Router();

userRouter.post("/signup", SignUpUserController);
userRouter.post("/signin", SignInUserController);
userRouter.post("/signout", SignOutUserController);
userRouter.post("/refresh", RefreshAccessTokenController);
userRouter.get("/me", authenticateUser, GetCurrentUserController);

export default userRouter;