import express from "express";
import { registerUser, loginUser } from "../Controllers/admin/Authcontrollers.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
