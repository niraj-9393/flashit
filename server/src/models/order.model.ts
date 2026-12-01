
import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    items: [
        {
            product: {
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
                min: 0,
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
            },
            subtotal: {
                type: Number,
                required: true,
                min: 0,
            },
        }
    ],

    deliveryAddress: {
        fullName: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        addressLine: {
            type: String,
            required: true,
        },
        landmark: String,
        city: {
            type: String,
            required: true,
        },
        state: {
            type: String,
            required: true,
        },
        pincode: {
            type: String,
            required: true,
        },
    },

    subtotal: {
        type: Number,
        required: true,
        min: 0,
    },

    deliveryFee: {
        type: Number,
        default: 0,
        min: 0,
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0,
    },

    paymentMethod: {
        type: String,
        enum: ["COD", "ONLINE"],
        required: true,
    },

    paymentStatus: {
        type: String,
        enum: ["PENDING", "PAID", "FAILED", "REFUNDED"],
        default: "PENDING",
    },

    status: {
        type: String,
        enum: [
            "PLACED",
            "CONFIRMED",
            "PREPARING",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
            "CANCELLED"
        ],
        default: "PLACED",
    },

    statusHistory: [
        {
            status: {
                type: String,
                required: true,
            },
            timestamp: {
                type: Date,
                default: Date.now,
            },
            note: String,
        }
    ],

    deliveredAt: Date,
    cancelledAt: Date,

}, { timestamps: true });

const Order = mongoose.model("Order", OrderSchema);

export default Order;
