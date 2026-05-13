const categoryModel = require("../models/category.model");

// get all
const getAll = async () => {
  return await categoryModel.find();
};

// get by id
const getById = async (id) => {
  return await categoryModel.findById(id);
};

// create
const createCategory = async (categoryData) => {
  return await categoryModel.create(categoryData);
};

// update
const updateCategory = async (id, updatedData) => {
  return await categoryModel.findByIdAndUpdate(id, updatedData, { new: true });
};

// delete
const deleteCategory = async (id) => {
  return await categoryModel.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  createCategory,
  updateCategory,
  deleteCategory,
};
