import type { NextFunction, Request, Response } from "express";
import sendResponse from "../utils/sendResponse";

const globalErrorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const isJwtError =
    err?.name === "JsonWebTokenError" || err?.name === "TokenExpiredError";

  const statuscode =
    err?.code === "23505"
      ? 409
      : isJwtError
      ? 401
      : err?.statuscode || 500;

  const message =
    err?.code === "23505"
      ? "Email already registered"
      : isJwtError
      ? "Invalid or expired token"
      : err?.message || "Internal Server Error";

  return sendResponse(res, {
    statuscode,
    success: false,
    message,
  });
};

export default globalErrorHandler;