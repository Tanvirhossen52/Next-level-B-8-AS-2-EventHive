import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./booking.service";

const ticketsBooked =async(req: Request, res: Response ,next:NextFunction)=>{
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
   
    return next(error)
   }
    
    
  
}




const getBooking =async(req: Request, res: Response,next:NextFunction)=>{
 try {
   const result=await bookingService.getBookingIntoDB(req.user?.id)
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
   })
 } catch (error: any) {
   return next(error)
  }

}
const cancelBooking =async(req: Request, res: Response,next:NextFunction)=>{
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
   return next(error)
  }

}

 export const bookingController ={
    ticketsBooked,
    getBooking,
    cancelBooking,
 } 