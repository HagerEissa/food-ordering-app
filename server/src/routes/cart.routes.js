const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cart.controller");

const { authMiddleware } = require("../middlewares/authMiddleware");

// get user cart
router.get("/", authMiddleware, cartController.getCart);

// add to cart
router.post("/", authMiddleware, cartController.addToCart);

// remove item
router.delete("/:productId", authMiddleware, cartController.removeFromCart);

// clear cart
router.delete("/clear/all", authMiddleware, cartController.clearCart);

router.put(
  "/decrease/:productId",
  authMiddleware,
  cartController.decreaseQuantity
);
module.exports = router;
