const cartModel = require("../models/cart.model");

// get cart by user
const getCartByUserId = async (userId) => {
  return await cartModel.findOne({ userId }).populate("products.productId");
};

// create cart
const createCart = async (cartData) => {
  return await cartModel.create(cartData);
};

// save cart
const saveCart = async (cart) => {
  return await cart.save();
};

// delete cart
const deleteCart = async (userId) => {
  return await cartModel.findOneAndDelete({
    userId,
  });
};

module.exports = {
  getCartByUserId,
  createCart,
  saveCart,
  deleteCart,
};
