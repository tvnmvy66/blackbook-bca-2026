import mongoose,{ Schema } from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },
        originalPrice: {
            type: Number,
        },
        stock: {
            type: Number,
            default: 0,
        },
        badges: {
            type: [String],
            default: [],
        },
        variant: {
            type: [
                {
                    productId: {
                        type: Schema.Types.ObjectId,
                        ref: "Product",
                        required: true,
                    },
                    color: {
                        type: String,
                        required: true,
                        trim: true,
                    },
                },
            ],
        },
        description: {
            type: String,
            required: true,
        },

        highlights: {
            type: [String],
            default: [],
            required: true,
        },

        about: {
            type: String,
            required: true,
        },

        new: {
            type: Boolean,
            default: false,
            required: true,
        },

        range: {
            type: String,
            enum: ["low", "medium", "high"],
            required: true,
        },

        soldout: {
            type: Boolean,
            default: false,
            required: true,
        },

        images: {
            type: [String],
            default: [],
        },

        image: {
            type: String,
            required: true,
        },

        category: {
            type: String,
        },

        subcategory: {
            type: String,
        },

        collections: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Product", productSchema);
