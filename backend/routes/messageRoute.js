import express from "express";
const router = express.Router();
import isAuthenticated from "../middleware/isAuthenticated.js";

import {sendMessage, getMessage } from "../controllers/messageController.js";

router.route("/send/:id").post(isAuthenticated,sendMessage);  // if authenticated then send message otherwise decline
router.route("/:id").get(isAuthenticated, getMessage);

export default router;