import { Router } from "express";
import { eventController } from "./event.controller";
import auth from '../../middleware/auth.middleware';
import organizer from "../../middleware/organizer.middleware";

const router =Router();

router.post("/",auth("organizer"),organizer,eventController.createEvent)
router.get("/",eventController.getAllevents)
router.get("/:id",eventController.getSingleEvents)
router.patch("/:id",auth("organizer"),organizer,eventController.updateEvents)
router.delete("/:id",auth(),eventController.deleteEvents)



export const eventRouter = router