const categoryService = require("../service/category.service");

// get all
const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get by id
const getCategoryById = async (req, res) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);

    res.status(200).json(category);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

// create
const addCategory = async (req, res) => {
  try {
    if (req.file) {
      req.body.imgURL = req.file.path;
    }

    const category = await categoryService.addCategory(req.body);

    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// update
const updateCategory = async (req, res) => {
  try {
    if (req.file) {
      req.body.imgURL = req.file.path;
    }

    const updatedCategory = await categoryService.updateCategory(
      req.params.id,
      req.body,
    );

    res.status(200).json(updatedCategory);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// delete
const deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await categoryService.deleteCategory(req.params.id);

    res.status(200).json(deletedCategory);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  addCategory,
  updateCategory,
  deleteCategory,
};
