import { Schema, model } from "mongoose"

const ReviewSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },
    user: {
      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        index: true,
      },
      name: {
        type: String,
        required: true,
        trim: true,
      },
      image: {
        type: String,
      },
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  }
)

/**
 * One review per product per email
 * anti-spam certified ✅
 */
ReviewSchema.index(
  { product: 1, "user.email": 1 },
  { unique: true }
)

const Review = model("Review", ReviewSchema)
export default Review
