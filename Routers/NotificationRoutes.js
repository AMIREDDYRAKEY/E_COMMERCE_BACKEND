import express from "express"
import { getNotifications,addNotification,updateNotification,deleteNotification } from "../Controllers/admin/NotificationsController.js"
const router=express.Router()
router.get("/", getNotifications);
router.post("/", addNotification);
router.put("/:id", updateNotification);
router.delete("/:id", deleteNotification);
export default router ;