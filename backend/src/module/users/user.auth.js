import jwt from "jsonwebtoken";
import { config } from "../../config/config.js";
import { HttpError } from "../../utils/httpError.js";

const ACCESS_TOKEN_COOKIE = "accessToken";
const REFRESH_TOKEN_COOKIE = "refreshToken";
const ACCESS_TOKEN_MAX_AGE = 15 * 60 * 1000;
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
const REFRESH_TOKEN_COOKIE_PATH = "/api/users/refresh";
const OBJECT_ID_PATTERN = /^[0-9a-f]{24}$/i;
const isProduction = config.nodeEnv === "production";

const baseCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
};

const accessCookieOptions = {
  ...baseCookieOptions,
  maxAge: ACCESS_TOKEN_MAX_AGE,
  path: "/",
};

const refreshCookieOptions = {
  ...baseCookieOptions,
  maxAge: REFRESH_TOKEN_MAX_AGE,
  path: REFRESH_TOKEN_COOKIE_PATH,
};

export const assertJwtSecrets = () => {
  const secrets = [
    ["JWT_ACCESS_SECRET", config.jwtAccessSecret],
    ["JWT_REFRESH_SECRET", config.jwtRefreshSecret],
  ];

 
};

const verifyToken = (token, secret, tokenName) => {
  if (!token) {
    throw new HttpError(401, `${tokenName} is required`);
  }

  assertJwtSecrets();

  try {
    const payload = jwt.verify(token, secret);

    if (
      typeof payload === "string" ||
      typeof payload.userId !== "string" ||
      !OBJECT_ID_PATTERN.test(payload.userId)
    ) {
      throw new HttpError(401, `Invalid ${tokenName}`);
    }

    return payload;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      throw new HttpError(401, `Invalid or expired ${tokenName}`);
    }

    throw error;
  }
};

export const createAccessToken = (userId) => {
  assertJwtSecrets();
  return jwt.sign({ userId }, config.jwtAccessSecret, { expiresIn: "15m" });
};

export const createAuthTokens = (userId) => {
  assertJwtSecrets();
  return {
    accessToken: jwt.sign(
      { userId },
      config.jwtAccessSecret,
      { expiresIn: "15m" },
    ),
    refreshToken: jwt.sign(
      { userId },
      config.jwtRefreshSecret,
      { expiresIn: "7d" },
    ),
  };
};

export const verifyAccessToken = (token) =>
  verifyToken(token, config.jwtAccessSecret, "access token");

export const verifyRefreshToken = (token) =>
  verifyToken(token, config.jwtRefreshSecret, "refresh token");

export const setAuthCookies = (res, { accessToken, refreshToken }) => {
  res.cookie(ACCESS_TOKEN_COOKIE, accessToken, accessCookieOptions);
  res.cookie(REFRESH_TOKEN_COOKIE, refreshToken, refreshCookieOptions);
};

export const setAccessTokenCookie = (res, accessToken) => {
  res.cookie(ACCESS_TOKEN_COOKIE, accessToken, accessCookieOptions);
};

export const clearAuthCookies = (res) => {
  res.clearCookie(ACCESS_TOKEN_COOKIE, {
    ...baseCookieOptions,
    path: "/",
  });
  res.clearCookie(REFRESH_TOKEN_COOKIE, {
    ...baseCookieOptions,
    path: REFRESH_TOKEN_COOKIE_PATH,
  });
};
