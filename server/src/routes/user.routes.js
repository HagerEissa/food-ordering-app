const express = require("express");

const router = express.Router();

const userController = require("../controllers/user.controller");

const { authMiddleware } = require("../middlewares/authMiddleware");

const { isAdmin } = require("../middlewares/authrtizationMiddelware");

router.get("/", authMiddleware, isAdmin, userController.getAllUsers);

router.get("/me", authMiddleware, userController.getCurrentUser);

router.get("/:id", authMiddleware, isAdmin, userController.getUserById);

router.put("/:id", authMiddleware, isAdmin, userController.updateUser);

router.delete("/:id", authMiddleware, isAdmin, userController.deleteUser);

module.exports = router;
