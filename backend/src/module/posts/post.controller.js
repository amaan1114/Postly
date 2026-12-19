import { HttpError } from "../../utils/httpError.js";
import httpResponse from "../../utils/httpResponse.js";
import {
  CreateCommentService,
  CreatePostService,
  GetCommentsService,
  GetLikedService,
  GetPostsService,
  LikePostService,
} from "./post.service.js";
import {
  createCommentSchema,
  createPostSchema,
  postIdSchema,
} from "./posts.schema.js";

export const GetPostsController = async (req, res, next) => {
  try {
    const posts = await GetPostsService(req.user.userId);

    return httpResponse(req, res, 200, posts, "Posts fetched successfully");
  } catch (error) {
    return next(error);
  }
};

export const GetCommentsController = async (req, res, next) => {
  try {
    const postIdResult = postIdSchema.safeParse(req.params.postId);

    if (!postIdResult.success) {
      const message = postIdResult.error.issues
        .map((issue) => issue.message)
        .join("; ");
      throw new HttpError(400, message);
    }

    const post = await GetCommentsService(postIdResult.data);

    return httpResponse(
      req,
      res,
      200,
      post,
      "Comments fetched successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const GetLikedController = async (req, res, next) => {
  try {
    const postIdResult = postIdSchema.safeParse(req.params.postId);

    if (!postIdResult.success) {
      const message = postIdResult.error.issues
        .map((issue) => issue.message)
        .join("; ");
      throw new HttpError(400, message);
    }

    const users = await GetLikedService(postIdResult.data);

    return httpResponse(
      req,
      res,
      200,
      users,
      "Post likes fetched successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const CreatePostController = async (req, res, next) => {
  try {
    const result = createPostSchema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join("; ");
      throw new HttpError(400, message);
    }

    const postId = await CreatePostService({
      ...result.data,
      userId: req.user.userId,
    });

    return httpResponse(
      req,
      res,
      201,
      { postId },
      "Post created successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const CreateCommentController = async (req, res, next) => {
  try {
    const postIdResult = postIdSchema.safeParse(req.params.postId);
    const commentResult = createCommentSchema.safeParse(req.body);

    if (!postIdResult.success || !commentResult.success) {
      const issues = [
        ...(postIdResult.success ? [] : postIdResult.error.issues),
        ...(commentResult.success ? [] : commentResult.error.issues),
      ];
      const message = issues.map((issue) => issue.message).join("; ");
      throw new HttpError(400, message);
    }

    const commentId = await CreateCommentService({
      postId: postIdResult.data,
      comment: commentResult.data.comment,
      userId: req.user.userId,
    });

    return httpResponse(
      req,
      res,
      201,
      { commentId },
      "Comment added successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const LikePostController = async (req, res, next) => {
  try {
    const postIdResult = postIdSchema.safeParse(req.params.postId);

    if (!postIdResult.success) {
      const message = postIdResult.error.issues
        .map((issue) => issue.message)
        .join("; ");
      throw new HttpError(400, message);
    }

    const liked = await LikePostService({
      postId: postIdResult.data,
      userId: req.user.userId,
    });

    return httpResponse(
      req,
      res,
      200,
      { liked },
      liked ? "Post liked successfully" : "Post unliked successfully",
    );
  } catch (error) {
    return next(error);
  }
};
