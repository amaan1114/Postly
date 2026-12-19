import { HttpError } from "../../utils/httpError.js";
import {
  createUser,
  findUserById,
  findUserForSignIn,
  findUserProfileById,
} from "./user.repo.js";
import {
  createAccessToken,
  verifyRefreshToken,
} from "./user.auth.js";

export const SignUpUserService = async (userData) => {
  try {
    return await createUser(userData);
  } catch (error) {
    if (error?.code !== 11000) {
      throw error;
    }

    const duplicateField = Object.keys(error.keyPattern ?? {})[0];
    const message =
      duplicateField === "email"
        ? "Email is already registered"
        : duplicateField === "username"
          ? "Username is already taken"
          : "Username or email is already in use";

    throw new HttpError(409, message);
  }
};

export const SignInUserService = async ({
  userEmail,
  userName,
  password,
}) => {
  const user = await findUserForSignIn({ userEmail, userName });

  if (!user || !(await user.comparePassword(password))) {
    throw new HttpError(401, "Invalid email/username or password");
  }

  return user._id.toString();
};

export const RefreshAccessTokenService = async (refreshToken) => {
  const payload = verifyRefreshToken(refreshToken);
  const user = await findUserById(payload.userId);

  if (!user) {
    throw new HttpError(401, "Refresh token is no longer valid");
  }

  return {
    userId: payload.userId,
    accessToken: createAccessToken(payload.userId),
  };
};

export const GetCurrentUserService = async (userId) => {
  const user = await findUserProfileById(userId);

  if (!user) {
    throw new HttpError(401, "User session is no longer valid");
  }

  return {
    userId: user._id.toString(),
    username: user.username,
    email: user.email,
  };
};

export default SignUpUserService;