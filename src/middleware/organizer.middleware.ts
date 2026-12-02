import type { NextFunction, Request, Response } from "express";
import sendResponse from "../utils/sendResponse";

const organizer =(req: Request, res: Response, next: NextFunction)=>{
if (req.user?.role !== "organizer") {
    return sendResponse(res, {
        statuscode: 403,
        success: false,
        message: "caller is not an organizer",
      });
    
}

next()
}

export default organizer