const cartRepo = require("../repositorty/cart.repo");

const productRepo = require("../repositorty/product.repo");

// get cart
const getCartForUser = async (userId) => {
  const cart = await cartRepo.getCartByUserId(userId);

  if (!cart) {
    throw Error("Cart not found");
  }

  return cart;
};

// add to cart
const addToCart = async (userId, productId, quantity) => {
  let cart = await cartRepo.getCartByUserId(userId);

  const product = await productRepo.getById(productId);

  if (!product) {
    throw Error("Product not found");
  }

  if (product.stock < quantity) {
    throw Error("Not enough stock");
  }

  const finalPrice = product.price * (1 - product.discount / 100);

  if (!cart) {
    cart = await cartRepo.createCart({
      userId,

      products: [
        {
          productId,
          quantity,
        },
      ],

      totalPrice: finalPrice * quantity,
    });
  } else {
    const existingProduct = cart.products.find(
      (p) => p.productId._id.toString() === productId,
    );

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.products.push({
        productId,
        quantity,
      });
    }

    cart.totalPrice += finalPrice * quantity;

    await cartRepo.saveCart(cart);
  }

  product.stock -= quantity;

  await product.save();

  return cart;
};

// remove from cart
const removeFromCart = async (userId, productId) => {
  const cart = await cartRepo.getCartByUserId(userId);

  if (!cart) {
    throw Error("Cart not found");
  }

  const productIndex = cart.products.findIndex(
    (p) => p.productId._id.toString() === productId,
  );

  if (productIndex === -1) {
    throw Error("Product not found in cart");
  }

  const product = await productRepo.getById(productId);

  const cartProduct = cart.products[productIndex];

  const finalPrice = product.price * (1 - product.discount / 100);

  cart.totalPrice -= finalPrice * cartProduct.quantity;

  product.stock += cartProduct.quantity;

  cart.products.splice(productIndex, 1);

  await product.save();

  await cartRepo.saveCart(cart);

  return cart;
};

// clear cart
const clearCart = async (userId) => {
  const cart = await cartRepo.getCartByUserId(userId);

  if (!cart) {
    throw Error("Cart not found");
  }

  for (const item of cart.products) {
    const product = await productRepo.getById(item.productId._id);

    product.stock += item.quantity;

    await product.save();
  }

  cart.products = [];

  cart.totalPrice = 0;

  await cartRepo.saveCart(cart);

  return cart;
};

// decrease quantity
const decreaseQuantity = async (userId, productId) => {
  const cart = await cartRepo.getCartByUserId(userId);

  if (!cart) {
    throw Error("Cart not found");
  }

  const cartItem = cart.products.find(
    (p) => p.productId._id.toString() === productId
  );

  if (!cartItem) {
    throw Error("Product not found in cart");
  }

  const product = await productRepo.getById(productId);

  const finalPrice =
    product.price * (1 - product.discount / 100);

  // لو الكمية 1 امسحيه
  if (cartItem.quantity === 1) {
    cart.products = cart.products.filter(
      (p) => p.productId._id.toString() !== productId
    );
  } else {
    cartItem.quantity -= 1;
  }

  cart.totalPrice -= finalPrice;

  product.stock += 1;

  await product.save();

  await cartRepo.saveCart(cart);

  return cart;
};

module.exports = {
  getCartForUser,
  addToCart,
  removeFromCart,
  clearCart,
  decreaseQuantity,
};
