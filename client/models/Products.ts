import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    highlights: {
      type: [String],
      default: [],
    },

    about: {
      type: String,
      required: true,
    },

    new: {
      type: Boolean,
      default: true,
    },

    range: {
      type: String,
      enum: ["high", "medium", "low"],
      default: "medium",
    },

    soldout: {
      type: Boolean,
      default: false,
    }
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
