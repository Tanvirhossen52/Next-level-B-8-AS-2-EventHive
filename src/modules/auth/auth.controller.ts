import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";


const userRegister = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await authService.createUserIntoDB(req.body);

    sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error: any) {
   return next(error);
  }
};

const userLogin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    const result = await authService.userLoginIntoDB(email, password);

    sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error: any) {
   return next(error);
  }
};

export const authController = {
  userRegister,
  userLogin,
};
