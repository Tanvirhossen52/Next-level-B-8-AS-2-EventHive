import AppError from "../../middleware/error.middleware";
import sendResponse from "../../utils/sendResponse";
import type { Request, Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
  try {
    const result = await eventService.createEventIntoDB(req.body, req.user?.id);

    sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error: any) {
    if (error instanceof AppError) {
      return res.status(error.statuscode).json({
        message: error.message,
      });
    }
    sendResponse(res, {
      statuscode: 400,
      success: false,
      message: "validation failure",
      error: error,
    });
  }
};

const getAllevents = async (req: Request, res: Response) => {
  try {
    const result = await eventService.getAllEventsIntoDB();

    sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 400,
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const getSingleEvents=async(req: Request, res: Response)=>{

try {
    const { id } = req.params;
 const result = await eventService.getSingleEventsIntoDB(id as string)
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
    
} catch (error: any) {
   if (error instanceof AppError) {
    return res.status(error.statuscode).json({
        message:error.message
    })
    
   }
    sendResponse(res, {
      statuscode: 400,
      success: false,
      message: error.message,
      error: error,
    });
  }
}

const updateEvents=async(req: Request, res: Response)=>{

  try {
    const {id} =req.params
    const reqOrganizer_id = req.user?.id
    
    const result=await eventService.updateEventIntoDB(req.body,reqOrganizer_id ,id as string )
     sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
    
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

const deleteEvents=async(req: Request, res: Response)=>{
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
   if (error instanceof AppError) {
    return res.status(error.statuscode).json({
        message:error.message
    })
    
   }
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: "server error",
      error: error,
    });
  }

}

export const eventController = {
  createEvent,
  getAllevents,
  getSingleEvents,
  updateEvents,
  deleteEvents,
};
