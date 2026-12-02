import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from '../../middleware/auth.middleware';

const router = Router()
router.post("/",auth( "attendee", "organizer"),bookingController.ticketsBooked)
router.get("/",auth( "attendee", "organizer"),bookingController.getBooking)
router.patch("/:id/cancel",auth( "attendee", "organizer"),bookingController.cancelBooking)

export const  bookingsRouter =router