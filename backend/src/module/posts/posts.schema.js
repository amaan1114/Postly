import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "A valid postId is required")
  .transform((id) => id.toLowerCase());

export const createPostSchema = z
  .object({
    text: z.string().trim().min(1, "Post text is required"),
  })
  .strict();

export const postIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "A valid postId is required")
  .transform((postId) => postId.toLowerCase());

export const createCommentSchema = z
  .object({
    comment: z.string().trim().min(1, "Comment text is required"),
  })
  .strict();

export default createPostSchema;