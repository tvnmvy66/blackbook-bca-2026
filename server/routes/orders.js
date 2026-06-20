import express from "express";
import Order from "../models/order.js";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { clerkAuth } from "../middleware/clerkAuth.js";
import mongoose from "mongoose";
import Product from "../models/product.js";
import logger from "../utils/logger.js";
import { sendOrderSuccessMail } from "../lib/mailer.js";
import { sendTelegramMessage } from "../lib/order-notification.js";

const router = express.Router();

const calculateOrderTotal = async (items) => {
  // Extract product IDs
  const productIds = items.map(i => new mongoose.Types.ObjectId(i.id));

  // Fetch products from DB
  const products = await Product.find({
    _id: { $in: productIds },
    soldout: { $ne: true },
  }).select("name price image images soldout");;

  if (products.length !== items.length) {
    throw new Error("Some products are invalid or sold out");
  }

  let total = 0;
  let orderItems = [];

  for (const product of products) {
    const item = items.find(
      i => i.id === product._id.toString()
    );

    const itemTotal = product.price * item.qty;
    total += itemTotal;

    orderItems.push({
      productId: product._id,
      image: product.image,
      name: product.name,
      price: product.price,
      quantity: item.qty,
      total: itemTotal,
    });
  }

  return {
    items: orderItems,
    total,
  };
};

/**
 * POST /api/orders/cod
 * Create Cash on Delivery order
 */
router.post("/cod", clerkAuth, async (req, res) => {
  try {
    const userInfo = await clerkClient.users.getUser(req.user.userId);
    const {
      user,
      items,
      shippingAddress,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "No items in order" });
    }

    const orderedItems = await calculateOrderTotal(items);
    const totalAmount = (orderedItems.total * 1.05) + 100;

    const order = new Order({
      user: {
        email: userInfo.emailAddresses[0].emailAddress,
        name: user.name,
        phone: user.phone,
      },
      items: orderedItems.items,
      shippingAddress: {
        line1: shippingAddress.line1,
        line2: shippingAddress.line2,
        landmark: shippingAddress.landmark,
        city: shippingAddress.city,
        state: shippingAddress.state,
        pin: shippingAddress.pin,
      },
      totalAmount: totalAmount.toFixed(2),
      paymentMethod: "COD",
      paymentStatus: "pending",
      orderStatus: "placed",
    });

    const savedOrder = await order.save();

    try {
      await sendOrderSuccessMail({
        to: savedOrder.user.email,
        name: savedOrder.user.name,
        orderId: savedOrder._id,
        items: savedOrder.items.map((i) => ({
          name: i.name,
          image: i.image,
          qty: i.quantity,
          price: i.price,
        })),
        total: savedOrder.totalAmount,
      });

      await sendTelegramMessage(`
      🛒 *New Order Received!*

      👤 User: ${savedOrder.user.name}
      💰 Amount: ₹${savedOrder.totalAmount}
      ⏰ Time: ${new Date().toLocaleString()}
      `);
      
    } catch (mailErr) {
      logger.error("Order Success Mail Error: ", mailErr);
    }

    res.status(201).json({
      message: "COD order placed successfully.",
    });
  } catch (err) {
    logger.error("/orders/cod", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

/**
 * GET /api/orders
 * Get all orders (admin)
 */
router.get("/", clerkAuth, async (req, res) => {
  try {
    const userInfo = await clerkClient.users.getUser(req.user.userId);
    if (!userInfo) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const email = userInfo.emailAddresses?.[0]?.emailAddress;
    if (!email) {
      return res.status(400).json({ message: "Email not found" });
    }

    const orders = await Order.find({ "user.email": email })
      .select("items orderStatus totalAmount createdAt")
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(orders);
  } catch (err) {
    logger.error("/orders/", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

/**
 * GET /api/orders/:id
 */
router.get("/:id", clerkAuth, async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid order ID" });
    }

    const userInfo = await clerkClient.users.getUser(req.user.userId);
    if (!userInfo) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const email = userInfo.emailAddresses?.[0]?.emailAddress;
    if (!email) {
      return res.status(400).json({ error: "Email not found" });
    }

    const order = await Order.findOne({
      _id: id,
      "user.email": email,
    });

    if (!order) return res.status(404).json({ error: "Order not found" });
    res.status(200).json(order);
  } catch {
    logger.error("/orders/:id", err);
    res.status(500).json({ error: "Invalid order ID" });
  }
});

export default router;
