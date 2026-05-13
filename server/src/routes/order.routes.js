const express = require("express");
const router = express.Router();

const orderController = require("../controllers/order.controller");

const { authMiddleware } = require("../middlewares/authMiddleware");

const { isAdmin } = require("../middlewares/authrtizationMiddelware");

// User Routes
router.post("/", authMiddleware, orderController.createOrder);

router.get("/my-orders", authMiddleware, orderController.getMyOrders);
router.get("/track/:orderId", authMiddleware, orderController.trackOrder);

// Admin Routes
router.get("/", authMiddleware, isAdmin, orderController.getAllOrders);

router.patch(
  "/:orderId/status",
  authMiddleware,
  isAdmin,
  orderController.updateOrderStatus,
);


module.exports = router;
