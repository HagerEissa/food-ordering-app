const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/category.controller");

const upload = require("../config/multerConfig");

const { authMiddleware } = require("../middlewares/authMiddleware");

const { isAdmin } = require("../middlewares/authrtizationMiddelware");

// public
router.get("/", categoryController.getAllCategories);

router.get("/:id", categoryController.getCategoryById);

// admin
router.post(
  "/",
  authMiddleware,
  isAdmin,
  upload.single("categoryImage"),
  categoryController.addCategory,
);

router.put(
  "/:id",
  authMiddleware,
  isAdmin,
  upload.single("categoryImage"),
  categoryController.updateCategory,
);

router.delete(
  "/:id",
  authMiddleware,
  isAdmin,
  categoryController.deleteCategory,
);

module.exports = router;
