import 'dotenv/config';
import express from 'express';
import connectDB from './lib/db.js';
import productRouter from "./routes/product.js";
import ReviewRouter from "./routes/review.js"
import ordersRouter from "./routes/orders.js";
import RazorpayRouter from "./routes/razorpay.js"
import AdminRouter from "./routes/admin.js"
import instagramRouter from "./routes/instagram.js";
import cors from "cors";
import { httpLogger } from "./middleware/httpLogger.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { adminAuth } from "./middleware/adminAuth.js"
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

connectDB();

const app = express();
const PORT = 5000;

app.set("trust proxy", 1);
app.use(apiLimiter);
app.use(express.json());
app.use(
    cors({
        origin: [
            "http://localhost:3000",
            "http://localhost:3001",
            "https://amsjulora.in",
            "https://www.amsjulora.in",
            "https://admin.amsjulora.in",
        ],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(httpLogger);
app.use("/api/products", productRouter);
app.use("/api/reviews", ReviewRouter)
app.use("/api/orders", ordersRouter);
app.use("/api/razorpay", RazorpayRouter);
app.use("/api/admin", adminAuth, AdminRouter);
app.use("/api/instagram", instagramRouter);

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Server is running successfully' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});