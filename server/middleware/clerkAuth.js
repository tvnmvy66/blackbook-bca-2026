import { verifyToken } from "@clerk/clerk-sdk-node";
import logger from "../utils/logger.js";

 export async function clerkAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing auth token" });
    }

    const token = authHeader.split(" ")[1];
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
    });

    req.user = {
      userId: payload.sub,
      sessionId: payload.sid,
    };

    next();
  } catch (err) {
    logger.error("Clerk auth failed:", err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
}
