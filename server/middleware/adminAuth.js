import { verifyToken } from "@clerk/clerk-sdk-node";
import logger from "../utils/logger.js";
import { clerkClient } from "@clerk/clerk-sdk-node";

const ADMIN_EMAILS = [
    "amsjulora44@gmail.com",
    "tanmay9987@gmail.com",
];

export async function adminAuth(req, res, next) {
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

        const userInfo = await clerkClient.users.getUser(req.user.userId);
        if (!userInfo) {
            return res.status(401).json({ message: "Missing user" });
        }

        const email = userInfo.emailAddresses?.[0]?.emailAddress;
        if (!email) {
            return res.status(400).json({ message: "Email not found" });
        }

        if (!ADMIN_EMAILS.includes(email)) {
            return res.status(403).json({ message: "Admin access denied" });
        }

        next();
    } catch (err) {
        logger.error("Clerk auth failed:", err);
        res.status(401).json({ message: "Invalid or expired token" });
    }
}
