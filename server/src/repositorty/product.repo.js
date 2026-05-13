const productModel = require("../models/product.model");

const getAll = async () => {
  return await productModel.find().populate("categoryId");
};

const getById = async (id) => {
  return await productModel.findById(id).populate("categoryId");
};

const createProduct = async (data) => {
  return await productModel.create(data);
};

const updateProduct = async (id, data) => {
  return await productModel.findByIdAndUpdate(id, data, { new: true });
};

const deleteProduct = async (id) => {
  return await productModel.findByIdAndDelete(id);
};

const getNewProducts = async () => {
  return await productModel.find({
    isnew: true,
  });
};

const getProductsForList = async (filter, sort, skip, limit) => {
  return await productModel
    .find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .populate("categoryId");
};

module.exports = {
  getAll,
  getById,
  createProduct,
  updateProduct,
  deleteProduct,
  getNewProducts,
  getProductsForList,
};
