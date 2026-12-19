import { z } from "zod";

export const signUpUserSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(1, "Username is required")
      .max(30, "Username must be at most 30 characters")
      .transform((username) => username.toLowerCase()),
    email: z
      .string()
      .trim()
      .email("A valid email address is required")
      .transform((email) => email.toLowerCase()),
    password: z.string().min(8, "Password must be at least 8 characters"),
  })
  .strict();

export const signInUserSchema = z
  .object({
    userEmail: z
      .string()
      .trim()
      .email("A valid email address is required")
      .transform((email) => email.toLowerCase())
      .optional(),
    userName: z
      .string()
      .trim()
      .min(1, "Username is required")
      .max(30, "Username must be at most 30 characters")
      .transform((username) => username.toLowerCase())
      .optional(),
    password: z.string().min(1, "Password is required"),
  })
  .strict()
  .refine(
    ({ userEmail, userName }) => Boolean(userEmail) !== Boolean(userName),
    {
      message: "Provide either a userEmail or a userName",
    },
  );

export default signUpUserSchema;