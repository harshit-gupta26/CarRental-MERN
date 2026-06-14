import express from "express";
import { protect } from "../middleware/auth.js";
import {
  addReview,
  getReviews
} from "../controllers/reviewController.js";

const router = express.Router();

router.post("/add", protect, addReview);
router.get("/:carId", getReviews);

export default router;