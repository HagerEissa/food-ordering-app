const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },

    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "products",
          required: true,
        },

        name: {
          en: {
            type: String,
            required: true,
          },

          ar: {
            type: String,
            required: true,
          },
        },

        image: {
          type: String,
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
      },
    ],

    totalPrice: {
      type: Number,
      required: true,
    },

    shippingAddress: {
      address: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },
    },

    paymentMethod: {
      type: String,

      enum: ["cash", "online"],

      default: "cash",
    },

    paymentStatus: {
      type: String,

      enum: ["pending", "paid"],

      default: "pending",
    },

    orderStatus: {
      type: String,

      enum: [
        "pending",
        "confirmed",
        "preparing",
        "on_the_way",
        "delivered",
        "cancelled",
      ],

      default: "pending",
    },
  },

  {
    timestamps: true,
  },
);

module.exports = mongoose.model("orders", orderSchema);
