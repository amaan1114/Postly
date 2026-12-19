import { verifyAccessToken } from "../module/users/user.auth.js";

export const authenticateUser = (req, res, next) => {
  try {
    const payload = verifyAccessToken(req.cookies?.accessToken);
    req.user = { userId: payload.userId };
    return next();
  } catch (error) {
    return next(error);
  }
};

export default authenticateUser;
