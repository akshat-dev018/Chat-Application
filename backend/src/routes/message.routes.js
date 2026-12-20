import express from "express";
import {protectRoute} from "../middleware/auth.middleware.js";
import { getMessages, getUsersForSidebar, sendMessages } from "../controllers/message.controller.js";


const router = express.Router()

// sidebar users
router.get("/users",protectRoute,getUsersForSidebar);

// content of users in that sidebar
router.get("/:id",protectRoute,getMessages);

// seder id
router.post("/send/:id",protectRoute,sendMessages);


export default router;