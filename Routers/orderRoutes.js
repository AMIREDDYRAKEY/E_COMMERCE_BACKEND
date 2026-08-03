import express from "express";
import { buyNow } from "../Controllers/admin/orderController.js";
 

const router = express.Router();

router.post("/buynow", buyNow);

export default router;
