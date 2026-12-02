import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../middleware/error.middleware";
import { bookingService } from "./booking.service";

const ticketsBooked =async(req: Request, res: Response)=>{
    try {
     const userID =req.user?.id 
 const result=await bookingService.ticketsBookedIntoDB(req.body,userID)
     sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "Tickets booked successfully",
      data: result,
   })
      
    } catch (error: any) {
   if (error instanceof AppError) {
    return res.status(error.statuscode).json({
        message:error.message
    })
    
   }
    sendResponse(res, {
      statuscode: 400,
      success: false,
      message: "validation failure ",
      error: error,
    });
  }
}




const getBooking =async(req: Request, res: Response)=>{
 try {
   const result=await bookingService.getBookingIntoDB(req.user?.id)
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
   })
 } catch (error: any) {
   if (error instanceof AppError) {
    return res.status(error.statuscode).json({
        message:error.message
    })
    
   }
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: "internal server error",
      error: error,
    });
  }

}
const cancelBooking =async(req: Request, res: Response)=>{
try {
  const {id} = req.params
  const userId = req.user?.id

   const result=await bookingService.cancelBookingIntoDB(id as string,userId)
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Booking cancelled successfully",
      data: result,
   })
 } catch (error: any) {
   if (error instanceof AppError) {
    return res.status(error.statuscode).json({
        message:error.message
    })
    
   }
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: "internal server error",
      error: error,
    });
  }

}

 export const bookingController ={
    ticketsBooked,
    getBooking,
    cancelBooking,
 } 