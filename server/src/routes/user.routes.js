const express = require("express");

const router = express.Router();

const userController = require("../controllers/user.controller");

const { authMiddleware } = require("../middlewares/authMiddleware");

const { isAdmin } = require("../middlewares/authrtizationMiddelware");

router.get("/", userController.getAllUsers);

router.get("/me",authMiddleware, userController.getCurrentUser);

router.get("/:id", userController.getUserById);

router.put("/:id", userController.updateUser);

router.delete("/:id", userController.deleteUser);

module.exports = router;
