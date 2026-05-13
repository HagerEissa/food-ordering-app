const orderRepo = require("../repositorty/order.repo");

const cartRepo = require("../repositorty/cart.repo");

// create order
const createOrder = async (userId, orderData) => {
  const cart = await cartRepo.getCartByUserId(userId);

  if (!cart || cart.products.length === 0) {
    throw Error("Cart is empty");
  }

  const products = cart.products.map((item) => ({
    productId: item.productId._id,

    name: item.productId.name,

    image: item.productId.imgURL,

    price: item.productId.price,

    quantity: item.quantity,

    total: item.productId.price * item.quantity,
  }));

  const order = await orderRepo.createOrder({
    userId,

    products,

    totalPrice: cart.totalPrice,

    shippingAddress: orderData.shippingAddress,

    paymentMethod: orderData.paymentMethod,

    paymentStatus: orderData.paymentMethod === "online" ? "paid" : "pending",
  });

  // clear cart
  cart.products = [];

  cart.totalPrice = 0;

  await cart.save();

  return order;
};

// get my orders
const getMyOrders = async (userId) => {
  return await orderRepo.getOrdersByUserId(userId);
};
const getOrderById = async (orderId) => {
  return await orderRepo.getById(orderId);
};

// get all orders (admin)
const getAllOrders = async () => {
  return await orderRepo.getAllOrders();
};

// update order status
const updateOrderStatus = async (orderId, status) => {
  const order = await orderRepo.getById(orderId);

  if (!order) {
    throw Error("Order not found");
  }

  order.orderStatus = status;

  await order.save();

  return order;
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById,
};
