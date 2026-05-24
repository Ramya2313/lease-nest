import express from "express";
import {
  getNotifications,
  markAsRead
} from "../controllers/notificationController.js";

const router = express.Router();

// Get notifications
router.get("/:user_id", getNotifications);

// Mark as read
router.put("/read/:id", markAsRead);

export default router;