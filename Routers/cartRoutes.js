import express from "express";
import { addToCart, getCart } from "../Controllers/admin/cartController.js";

const router = express.Router();

router.post("/add",  addToCart);
router.get("/",  getCart);

export default router;
