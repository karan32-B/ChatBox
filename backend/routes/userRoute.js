import express from "express";
const router = express.Router();

import { registerUser, login, logout, getCurrentUser, getOtherUsers } from "../controllers/userController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

router.route(["/register", "/Register"]).post(registerUser);
router.route(["/login", "/Login"]).post(login);
router.route(["/logout", "/Logout"]).post(logout);
router.get("/me", isAuthenticated, getCurrentUser);
router.route(["/", "/User"]).get(isAuthenticated, getOtherUsers);

export default router;
