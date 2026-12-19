import mongoose from "mongoose";
import Post from "../../models/post.js";
import User from "../../models/user.js";

export const createPost = async (postData) => {
  const post = await Post.create(postData);
  return post._id.toString();
};

export const getAllPosts = async (userId) => {
  const [posts, user] = await Promise.all([
    Post.find()
      .populate("userId", "username")
      .sort({ createdAt: -1 })
      .lean(),
    User.findById(userId).select("likedPosts").lean(),
  ]);
  const likedPostIds = new Set(
    (user?.likedPosts ?? []).map((postId) => postId.toString()),
  );

  return posts.map((post) => ({
    ...post,
    liked: likedPostIds.has(post._id.toString()),
  }));
};

export const getPostComments = async (postId) =>
  Post.findById(postId)
    .select("comments commentsCount")
    .populate("comments.userId", "username");

export const getPostLikes = async (postId) => {
  const postExists = await Post.exists({ _id: postId });

  if (!postExists) {
    return null;
  }

  return User.find({ likedPosts: postId }).select("username");
};

export const addComment = async ({ postId, comment, userId }) => {
  const commentId = new mongoose.Types.ObjectId();
  const result = await Post.updateOne(
    { _id: postId },
    {
      $push: {
        comments: {
          _id: commentId,
          comment,
          userId,
        },
      },
      $inc: { commentsCount: 1 },
    },
    { runValidators: true },
  );

  return result.matchedCount === 1 ? commentId.toString() : null;
};

export const togglePostLike = async ({ postId, userId }) => {
  const [user, post] = await Promise.all([
    User.findById(userId),
    Post.findById(postId).select("_id"),
  ]);

  if (!user || !post) {
    return null;
  }

  const alreadyLiked = user.likedPosts.some((likedPostId) =>
    likedPostId.equals(postId),
  );
  const userUpdate = alreadyLiked
    ? User.updateOne(
        { _id: userId, likedPosts: postId },
        { $pull: { likedPosts: postId } },
      )
    : User.updateOne(
        { _id: userId, likedPosts: { $ne: postId } },
        { $addToSet: { likedPosts: postId } },
      );
  const result = await userUpdate;

  if (result.modifiedCount !== 1) {
    return null;
  }

  await Post.updateOne(
    { _id: postId },
    { $inc: { likesCount: alreadyLiked ? -1 : 1 } },
    { runValidators: true },
  );

  return !alreadyLiked;
};

export default createPost;