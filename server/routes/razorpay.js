import express from "express";
import Order from "../models/order.js";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { clerkAuth } from "../middleware/clerkAuth.js";
import mongoose from "mongoose";
import Product from "../models/product.js";
import razorpay from "../utils/razorpay.js";
import crypto from "crypto";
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
 * POST /api/razorpay/create-order
 * Create Razorpay Order
 */
router.post("/create-order", clerkAuth, async (req, res) => {
  try {
    const userInfo = await clerkClient.users.getUser(req.user.userId);
    if (!userInfo) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const email = userInfo.emailAddresses?.[0]?.emailAddress;
    if (!email) {
      return res.status(400).json({ message: "Email not found" });
    }

    const {
      user,
      items,
      shippingAddress,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "No items in order" });
    }

    const orderedItems = await calculateOrderTotal(items);
    const totalAmount = (orderedItems.total * 1.05)

    const order = await razorpay.orders.create({
      amount: Math.round(Number(totalAmount) * 100), // Razorpay uses paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    });

    const dbOrder = new Order({
      user: {
        email: email,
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
      order_id: order.id,
      paymentMethod: "Prepaid",
      paymentStatus: "pending",
      orderStatus: "pending",
    });

    await dbOrder.save();

    res.json(order);
  } catch (err) {
    logger.error("/razorpay/create-order", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

/**
 * POST /api/razorpay/create
 * Verify Razorpay Order
 */
router.post("/verify", clerkAuth, async (req, res) => {
  try {
    const userInfo = await clerkClient.users.getUser(req.user.userId);
    if (!userInfo) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const email = userInfo.emailAddresses?.[0]?.emailAddress;
    if (!email) {
      return res.status(400).json({ message: "Email not found" });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id && !razorpay_payment_id && !razorpay_signature) {
      return res.status(400).json({ message: "invalid Payload" });
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      const order = await Order.findOneAndUpdate(
        {
          order_id: razorpay_order_id,
          "user.email": email,
        },
        {
          $set: {
            payment_id: razorpay_payment_id,
            paymentStatus: "paid",
            orderStatus: "placed",
          },
        },
        { new: true }
      );

      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      try {
        await sendOrderSuccessMail({
          to: order.user.email,
          name: order.user.name,
          orderId: order._id,
          items: order.items.map((i) => ({
            name: i.name,
            image: i.image,
            qty: i.quantity,
            price: i.price,
          })),
          total: order.totalAmount,
        });

        await sendTelegramMessage(`
          🛒 *New Order Received!*
          
          👤 User: ${order.user.name}
          💰 Amount: ₹${order.totalAmount}
          ⏰ Time: ${new Date().toLocaleString()}
          `);

      } catch (mailErr) {
        logger.error("Order Success Mail Error: ", mailErr);
      }
      return res.json({ success: true });
    }
    res.status(400).json({ success: false });
  } catch (err) {
    logger.error("/razorpay/verify", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

export default router;
