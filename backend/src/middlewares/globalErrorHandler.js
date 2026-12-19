import { HttpError } from "../utils/httpError.js";
import httpResponse from "../utils/httpResponse.js";

export const globalErrorHandler = (error, req, res, next) => {
  console.error("Request error:", error);

  if (res.headersSent) {
    return next(error);
  }

  const isHttpError = error instanceof HttpError;
  const status = isHttpError ? error.statusCode : 500;
  const message = isHttpError ? error.message : "Internal Server Error";

  return httpResponse(req, res, status, null, message);
};

export default globalErrorHandler;