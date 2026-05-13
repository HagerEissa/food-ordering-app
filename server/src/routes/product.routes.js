const express = require("express");

const router = express.Router();

const productController = require("../controllers/product.controller");

const upload = require("../config/multerConfig");

const { authMiddleware } = require("../middlewares/authMiddleware");

const { isAdmin } = require("../middlewares/authrtizationMiddelware");

// public routes
router.get("/", productController.getAllProducts);

router.get("/list", productController.getProductForList);

router.get("/new", productController.getNewProducts);

router.get("/:id", productController.getProductById);

// admin routes
router.post(
  "/",
  authMiddleware,
  isAdmin,
  upload.single("productImage"),
  productController.addProduct,
);

router.put(
  "/:id",
  authMiddleware,
  isAdmin,
  upload.single("productImage"),
  productController.updateProduct,
);

router.delete("/:id", authMiddleware, isAdmin, productController.deleteProduct);

module.exports = router;
