import type { Response } from "express";

type TResponse = {
  statuscode: number;
  success: boolean;
  message: string;
  data?: any;
};

const sendResponse = (res: Response, payload: TResponse) => {
  if (payload.success === false) {
    return res.status(payload.statuscode || 500).json({
      success: false,
      message: payload.message,
    });
  }

  return res.status(payload.statuscode || 200).json({
    success: true,
    message: payload.message,
    data: payload.data,
  });
};

export default sendResponse;