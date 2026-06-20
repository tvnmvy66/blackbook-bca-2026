import express from "express";
import Review from "../models/review.js";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { clerkAuth } from "../middleware/clerkAuth.js";
import logger from "../utils/logger.js";

const router = express.Router();

/**
 * GET /api/review/ 
 * Get all reviews
 */
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 }).limit(10);

    if (!reviews) {
      return res.status(404).json({ error: "reviews not found" });
    }
    
    res.status(200).json(reviews);
  } catch (err) {
    logger.error("/reviews/:id", err);
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});

/**
 * GET /api/review/:id
 * Get single item review
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const reviews = await Review.find({ product : id }).sort({ createdAt: -1 }).limit(10);

    if (!reviews) {
      return res.status(404).json({ error: "reviews not found" });
    }
    
    res.status(200).json(reviews);
  } catch (err) {
    logger.error("/reviews/:id", err);
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});

router.post("/", clerkAuth, async (req, res) => {
  try {
    const userInfo = await clerkClient.users.getUser(req.user.userId);
    console.log(userInfo.imageUrl)
    const { productId, rating, comment } = req.body
    // basic sanity checks
    if (!productId || !rating) {
      return res.status(400).json({
        error: "Product ID and rating are required",
      })
    }

    const review = await Review.create({
      product: productId,
      user: {
        email: userInfo.emailAddresses[0].emailAddress,
        name: `${userInfo.firstName || "User"} ${userInfo.lastName || ""}`.trim(),
        image: userInfo.imageUrl
      },
      rating,
      comment,
    })
    
    res.status(200).json(review);
  } catch (err) {
    logger.error("/reviews/:id", err);
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});


export default router;
