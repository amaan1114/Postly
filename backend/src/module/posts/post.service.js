import { HttpError } from "../../utils/httpError.js";
import {
  addComment,
  createPost,
  getAllPosts,
  getPostComments,
  getPostLikes,
  togglePostLike,
} from "./post.repo.js";

export const CreatePostService = async (postData) => createPost(postData);

export const GetPostsService = async (userId) => getAllPosts(userId);

export const GetCommentsService = async (postId) => {
  const post = await getPostComments(postId);

  if (!post) {
    throw new HttpError(404, "Post not found");
  }

  return post;
};

export const GetLikedService = async (postId) => {
  const users = await getPostLikes(postId);

  if (users === null) {
    throw new HttpError(404, "Post not found");
  }

  return users;
};

export const CreateCommentService = async (commentData) => {
  const commentId = await addComment(commentData);

  if (!commentId) {
    throw new HttpError(404, "Post not found");
  }

  return commentId;
};

export const LikePostService = async (likeData) => {
  const liked = await togglePostLike(likeData);

  if (liked === null) {
    throw new HttpError(404, "User or post not found");
  }

  return liked;
};

export default CreatePostService;