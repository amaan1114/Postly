import { HttpError } from "../../utils/httpError.js";
import httpResponse from "../../utils/httpResponse.js";
import {
  clearAuthCookies,
  createAuthTokens,
  setAccessTokenCookie,
  setAuthCookies,
} from "./user.auth.js";
import {
  GetCurrentUserService,
  RefreshAccessTokenService,
  SignInUserService,
  SignUpUserService,
} from "./user.service.js";
import { signInUserSchema, signUpUserSchema } from "./user.schema.js";

export const SignUpUserController = async (req, res, next) => {
  try {
    const result = signUpUserSchema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join("; ");
      throw new HttpError(400, message);
    }

    const userId = await SignUpUserService(result.data);
    setAuthCookies(res, createAuthTokens(userId));

    return httpResponse(
      req,
      res,
      201,
      { userId },
      "User signed up successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const SignInUserController = async (req, res, next) => {
  try {
    const result = signInUserSchema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join("; ");
      throw new HttpError(400, message);
    }

    const userId = await SignInUserService(result.data);
    setAuthCookies(res, createAuthTokens(userId));

    return httpResponse(
      req,
      res,
      200,
      { userId },
      "User signed in successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const SignOutUserController = (req, res, next) => {
  try {
    clearAuthCookies(res);

    return httpResponse(
      req,
      res,
      200,
      { signedOut: true },
      "User signed out successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const GetCurrentUserController = async (req, res, next) => {
  try {
    const user = await GetCurrentUserService(req.user.userId);

    return httpResponse(
      req,
      res,
      200,
      user,
      "Current user fetched successfully",
    );
  } catch (error) {
    return next(error);
  }
};

export const RefreshAccessTokenController = async (req, res, next) => {
  try {
    const result = await RefreshAccessTokenService(
      req.cookies?.refreshToken,
    );
    setAccessTokenCookie(res, result.accessToken);

    return httpResponse(
      req,
      res,
      200,
      { userId: result.userId },
      "Access token refreshed successfully",
    );
  } catch (error) {
    if (error instanceof HttpError && error.statusCode === 401) {
      clearAuthCookies(res);
    }

    return next(error);
  }
};

export default SignUpUserController;