import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";
import AppError  from '../../middleware/error.middleware';


const  userRegister = async(req:Request,res:Response)=> {
try {
    
 const result = await authService.createUserIntoDB(req.body)

    sendResponse(res,{
        statuscode:201,
        success: true,
        message: "User registered successfully",
        data:result,

 })
} catch (error: any) {
      if (error.code === "23505") {
        return res.status(409).json({
           success:false,
           message:" email already registered"

        })
        
    }
  sendResponse(res,{
        statuscode:400,
        success: false,
        message: "validation failure",
        error:error,

 })

}
}

const  userLogin =async(req:Request,res:Response)=>{
   try {
 const {email,password} =req.body

 const result = await authService.userLoginIntoDB(email,password)

    sendResponse(res,{
        statuscode:200,
        success: true,
        message: "Login successful",
        data:result,

 })
} catch (error: any) {

  
   if (error instanceof AppError) {
    return res.status(error.statuscode).json({
        message:error.message
    })
    
   }
   
   
 
  sendResponse(res,{
        statuscode:400,
        success: false,
        message: "validation failure",
        error:error,

 })
























































 

}

}

export const authController={
    userRegister,
    userLogin
}