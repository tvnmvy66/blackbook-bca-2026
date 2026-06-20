import express from "express";
import Order from "../models/order.js"
import Product from "../models/product.js"
import logger from "../utils/logger.js";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const router = express.Router();

function getPublicId(url) {
  // removes version + extension
  return url
    .split("/")
    .pop()
    ?.split(".")[0]
}

router.get("/protected", async (req, res) => {
  try {
    res.status(200).json({ success: true });
  } catch (err) {
    logger.error("admin/protected/", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
})

router.get("/orders", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const [orders, total] = await Promise.all([
      Order.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Order.countDocuments(),
    ])

    res.status(200).json({
      data: orders,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (err) {
    logger.error("admin/orders/", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.put("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // whitelist fields that admin is allowed to update
    const allowedUpdates = [
      "orderStatus",
      "paymentStatus",
      "trackingId",
      "delivered",
      "deliveredAt",
    ];

    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No valid fields to update" });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.status(200).json(updatedOrder);
  } catch (err) {
    logger.error("admin/orders/:id PUT", err);
    res.status(500).json({ error: "Failed to edit order" });
  }
})

router.delete("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params
    const order = await Order.findByIdAndDelete(id)
    res.status(200).json(order);
  } catch (err) {
    logger.error("admin/orders/:id DELETE", err);
    res.status(500).json({ error: "Failed to edit order" });
  }
})

router.get("/products", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const [products, total] = await Promise.all([
      Product.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Product.countDocuments(),
    ])

    res.status(200).json({
      data: products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (err) {
    logger.error("admin/products/", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params
    const product = await Product.findByIdAndDelete(id)

    // delete images from cloudinary
    if (Array.isArray(product.images) && product.images.length > 0) {
      const publicIds = product.images
        .map(getPublicId)
        .filter(Boolean)

      if (publicIds.length > 0) {
        await cloudinary.api.delete_resources(publicIds)
      }
    }
    
    res.status(200).json({ success : true});
  } catch (err) {
    logger.error("admin/orders/:id DELETE", err);
    res.status(500).json({ error: "Failed to edit order" });
  }
})

router.put("/products/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.status(200).json(updated)
  } catch (err) {
    logger.error("admin/orders/:id PUT", err)
    res.status(500).json({ error: "Failed to update product" })
  }
})

router.post("/products", async (req, res) => {
  try {
    const {
      name,
      price,
      originalPrice,
      stock,
      badges,
      description,
      highlights,
      variant,
      range,
      about,
      image,      // main image (string URL)
      images,     // gallery images (string[])
      category,
      subcategory,
      collections,
      soldOut,
    } = req.body
    
    // basic validation (no nonsense)
    if (!name || !price ) {
      return res.status(400).json({
        error: "name, price and main image are required",
      })
    }

    const product = new Product({
      name: name.trim(),
      price,
      originalPrice,
      stock: stock || 0,
      badges: badges || [],
      variant: variant || [],
      description,
      highlights,
      range,
      about,
      image: image || "/logo.png",
      images: images || ["/logo.png","/logo.png"],
      category,
      subcategory,
      collections,
      soldOut,
      new: true
    })

    await product.save()

    return res.status(201).json({ message: "Product created successfully" })
  } catch (err) {
    logger.error("admin/products/ POST", err)
    res.status(500).json({ error: "Failed to create new product" })
  }
})

export default router;
