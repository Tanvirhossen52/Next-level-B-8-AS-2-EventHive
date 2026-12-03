 import  { type Express, type NextFunction, type Request, type Response } from 'express';
 
 const globalErrorHandle=(err:any, req:Request, res:Response, next:NextFunction) => {
  console.error(err.stack); // Log the error

  res.status(400).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
}

export default globalErrorHandle