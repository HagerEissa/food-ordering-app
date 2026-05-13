const productService = require("../service/product.service");

// get all
const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get by id
const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);

    res.status(200).json(product);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

// create
const addProduct = async (req, res) => {
  try {
    if (req.file) {
      req.body.imgURL = req.file.path;
    }

    const product = await productService.addProduct(req.body);

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// update
const updateProduct = async (req, res) => {
  try {
    if (req.file) {
      req.body.imgURL = req.file.path;
    }

    const updatedProduct = await productService.updateProduct(
      req.params.id,
      req.body,
    );

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// delete
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await productService.deleteProduct(req.params.id);

    res.status(200).json(deletedProduct);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

// new products
const getNewProducts = async (req, res) => {
  try {
    const products = await productService.getNewProducts();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// list
const getProductForList = async (req, res) => {
  try {
    const products = await productService.getProductForList(req.query);

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
  getNewProducts,
  getProductForList,
};
