import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      email: { type: String, required: true },
      name: { type: String, required: true },
      phone: { type: String, required: true },
    },

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        image: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        total: {
          type: Number,
          required: true,
        },
      }
    ],

    shippingAddress: {
      line1: {
        type: String,
        trim: true,
        maxlength: 200,
      },
      line2: {
        type: String,
        trim: true,
        maxlength: 200,
      },
      landmark: {
        type: String,
        trim: true,
        maxlength: 200,
      },
      city: {
        type: String,
        trim: true,
        maxlength: 50,
      },
      state: {
        type: String,
        trim: true,
        maxlength: 50,
      },
      pin: {
        type: String,
        trim: true,
        maxlength: 6,
      },
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "Prepaid"],
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      required: true
    },

    orderStatus: {
      type: String,
      enum: ["placed", "confirmed", "shipped", "delivered", "cancelled", "returned", "processing", "pending"],
      default: "pending",
      required: true
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    trackingId: {
      type: String,
    },

    delivered: {
      type: Boolean,
      default: false,
    },

    deliveredAt: {
      type: Date,
    },

    order_id: {
      type: String
    },

    payment_id: {
      type: String
    }

  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
