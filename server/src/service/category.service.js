const categoryRepo = require("../repositorty/category.repo");

// get all
const getAllCategories = async () => {
  return await categoryRepo.getAll();
};

// get by id
const getCategoryById = async (id) => {
  const category = await categoryRepo.getById(id);

  if (!category) {
    throw Error("Category not found");
  }

  return category;
};

// create
const addCategory = async (categoryData) => {
  if (!categoryData.name?.en || !categoryData.name?.ar) {
    throw Error("Arabic and English names are required");
  }

  if (!categoryData.imgURL) {
    throw Error("Image is required");
  }

  return await categoryRepo.createCategory(categoryData);
};

// update
const updateCategory = async (id, updatedData) => {
  const existingCategory = await categoryRepo.getById(id);

  if (!existingCategory) {
    throw Error("Category not found");
  }

  return await categoryRepo.updateCategory(id, updatedData);
};

// delete
const deleteCategory = async (id) => {
  const existingCategory = await categoryRepo.getById(id);

  if (!existingCategory) {
    throw Error("Category not found");
  }

  return await categoryRepo.deleteCategory(id);
};

module.exports = {
  getAllCategories,
  getCategoryById,
  addCategory,
  updateCategory,
  deleteCategory,
};
