import { Router } from "express";
import {
  CreateCommentController,
  CreatePostController,
  GetCommentsController,
  GetLikedController,
  GetPostsController,
  LikePostController,
} from "./post.controller.js";
import { authenticateUser } from "../../middlewares/authenticateUser.js";

const postRouter = Router();

postRouter.get("/", authenticateUser, GetPostsController);
postRouter.get("/:postId/comments", GetCommentsController);
postRouter.get("/:postId/likes", GetLikedController);
postRouter.post("/", authenticateUser, CreatePostController);
postRouter.post("/:postId/comments", authenticateUser, CreateCommentController);
postRouter.post("/:postId/like", authenticateUser, LikePostController);

export default postRouter;