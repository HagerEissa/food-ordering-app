const cartService = require("../service/cart.service");

// get cart
const getCart = async (req, res) => {
  try {
    const cart = await cartService.getCartForUser(req.user.id);

    res.status(200).json(cart);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

// add to cart
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await cartService.addToCart(req.user.id, productId, quantity);

    res.status(201).json(cart);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// remove from cart
const removeFromCart = async (req, res) => {
  try {
    const cart = await cartService.removeFromCart(
      req.user.id,
      req.params.productId,
    );

    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// clear cart
const clearCart = async (req, res) => {
  try {
    const cart = await cartService.clearCart(req.user.id);

    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};
const decreaseQuantity = async (req, res) => {
  try {
    const cart = await cartService.decreaseQuantity(
      req.user.id,
      req.params.productId
    );

    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
  decreaseQuantity,
};
