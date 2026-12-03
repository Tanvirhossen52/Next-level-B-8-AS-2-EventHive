
import sendResponse from "../../utils/sendResponse";
import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const result = await eventService.createEventIntoDB(req.body, req.user?.id);

    sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error: any) {
    return next(error)
  }
};

const getAllevents = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const result = await eventService.getAllEventsIntoDB();

    sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: any) {
   return next(error)
  }
};

const getSingleEvents=async(req: Request, res: Response,next:NextFunction)=>{

try {
    const { id } = req.params;
 const result = await eventService.getSingleEventsIntoDB(id as string)
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Event retrieved successfully",
      data: result,
    });
    
} catch (error: any) {
  return next(error)
  }
}

const updateEvents=async(req: Request, res: Response,next:NextFunction)=>{

  try {
    const {id} =req.params
    const reqOrganizer_id = req.user?.id
    
    const result=await eventService.updateEventIntoDB(req.body,reqOrganizer_id ,id as string )
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Event updated successfully",
      data: result,
    });
    
  } catch (error: any) {
   return next(error)
  }

}

const deleteEvents=async(req: Request, res: Response,next:NextFunction)=>{
try {
   const {id} =req.params
   const reqOrganizerId =req.user?.id
    await eventService.deleteEventIntoDB(reqOrganizerId  ,id as string)
     sendResponse(res, {
     statuscode: 200,
      success: true,
      message: "Event deleted successfully",
      data: null,
    });
  
}  catch (error: any) {
   return next(error)
  }

}

export const eventController = {
  createEvent,
  getAllevents,
  getSingleEvents,
  updateEvents,
  deleteEvents,
};
