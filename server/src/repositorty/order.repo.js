const orderModel = require("../models/order.model");

// create
const createOrder = async (orderData) => {
  return await orderModel.create(orderData);
};

// get all
const getAllOrders = async () => {
  return await orderModel.find().populate("userId");
};

// get user orders
const getOrdersByUserId = async (userId) => {
  return await orderModel.find({
    userId,
  });
};

// get by id
const getById = async (id) => {
  return await orderModel.findById(id);
};

// update status
const updateOrder = async (id, updatedData) => {
  return await orderModel.findByIdAndUpdate(id, updatedData, { new: true });
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrdersByUserId,
  getById,
  updateOrder,
};
