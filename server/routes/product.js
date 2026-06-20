import express from "express";
import Product from "../models/product.js";
import logger from "../utils/logger.js";

const router = express.Router();

// ============================================================================
// Badge Logic Helpers
// ============================================================================

function getDisplayBadge(product) {
    const priority = [
        "Limited Edition", 
        "Bestseller", 
        "Trending", 
        "Sale", 
        "New Arrival", 
        "Limited Stock", 
        "New"
    ];
    
    let currentBadges = product.badges ? [...product.badges] : [];

    // Automatic badges
    if (product.originalPrice && product.originalPrice > product.price) {
        currentBadges.push("Sale");
    }
    if (product.stock > 0 && product.stock < 10) {
        currentBadges.push("Limited Stock");
    }
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    if (new Date(product.createdAt) > thirtyDaysAgo) {
        currentBadges.push("New");
    }

    for (const p of priority) {
        if (currentBadges.includes(p)) {
            return p;
        }
    }
    return null;
}

function processProducts(products) {
    if (!Array.isArray(products)) {
        const product = products.toObject ? products.toObject() : products;
        return {
            ...product,
            displayBadge: getDisplayBadge(product)
        };
    }
    return products.map(p => {
        const productObject = p.toObject ? p.toObject() : p;
        return {
            ...productObject,
            displayBadge: getDisplayBadge(productObject)
        };
    });
}


/**
 * GET /api/items/:id
 * Get single item
 */
router.get("/info/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Product.findById(id);

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.status(200).json(processProducts(item));
  } catch (err) {
    logger.error("/products/:id", err);
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});

/**
 * GET /api/new-arrivals
 * Get new arrivals item
 */
router.get("/new-arrivals", async (req, res) => {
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
      data: processProducts(products),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (err) {
    logger.error("products/new-arrivals", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.get("/range/:range", async (req, res) => {
  try {
    const { range } = req.params;
    const page = Number(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const filter = {
      range: range,
      soldout: { $ne: true },
    };
    
    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ])

    res.status(200).json({
        data: processProducts(products),
        total,
        page,
        totalPages: Math.ceil(total / limit),
      });

  } catch (err) {
    logger.error("/category/:category", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const page = Number(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const filter = {
      category: category,
      soldout: { $ne: true },
    };

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ])

    res.status(200).json({
        data: processProducts(products),
        total,
        page,
        totalPages: Math.ceil(total / limit),
      });

  } catch (err) {
    logger.error("/category/:category", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/subcategory/:subcategory", async (req, res) => {
  try {
    const { subcategory } = req.params;
    const page = Number(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const filter = {
      subcategory: subcategory,
      soldout: { $ne: true },
    };

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ])

    res.status(200).json({
        data: processProducts(products),
        total,
        page,
        totalPages: Math.ceil(total / limit),
      });
  } catch (err) {
    logger.error("/subcategory/:subcategory", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/collections/:collections", async (req, res) => {
  try {
    const { collections } = req.params;
    const page = Number(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const filter = {
      collections: collections,
      soldout: { $ne: true },
    };

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ])

    res.status(200).json({
        data: processProducts(products),
        total,
        page,
        totalPages: Math.ceil(total / limit),
      });
      
  } catch (err) {
    logger.error("/collections/:collections", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;

