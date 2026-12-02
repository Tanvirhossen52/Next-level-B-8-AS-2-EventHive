import type { NextFunction, Request, Response } from "express";
import AppError from "./error.middleware";
import sendResponse from "../utils/sendResponse";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/env";
import { pool } from "../config/db";

const auth = (...roles: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const headerAuth = req.headers.authorization;

      if (typeof headerAuth !== "string") {
        throw new AppError("missing/invalid token", 401);
      }

      const token = headerAuth.toLowerCase().startsWith("bearer ")
        ? headerAuth.slice(7).trim()
        : headerAuth.trim();

      if (!token) {
        sendResponse(res, {
          statuscode: 401,
          success: false,
          message: "missing/invalid token",
        });
      }

      const decoded = jwt.verify(token, config.jwt_secret) as JwtPayload;

      const user = await pool.query(
        `
        SELECT * FROM users
            WHERE id = $1
        
        `,
        [decoded.id],
      );
      if (user.rowCount === 0) {
        sendResponse(res, {
          statuscode: 401,
          success: false,
          message: "missing/invalid token",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        sendResponse(res, {
          statuscode: 401,
          success: false,
          message: "missing/invalid token",
        });
      }

      req.user = decoded;

      next();
    } catch (error) {
      next(error);
    }
  };
};
export default auth;
