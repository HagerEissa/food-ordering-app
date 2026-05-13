const productRepo = require("../repositorty/product.repo");

const getAllProducts = async () => {
  return await productRepo.getAll();
};

const getProductById = async (id) => {
  const product = await productRepo.getById(id);

  if (!product) {
    throw Error("Product not found");
  }

  return product;
};

const addProduct = async (data) => {
  return await productRepo.createProduct(data);
};

const updateProduct = async (id, data) => {
  const updatedProduct = await productRepo.updateProduct(id, data);

  if (!updatedProduct) {
    throw Error("Product not found");
  }

  return updatedProduct;
};

const deleteProduct = async (id) => {
  const deletedProduct = await productRepo.deleteProduct(id);

  if (!deletedProduct) {
    throw Error("Product not found");
  }

  return deletedProduct;
};

const getNewProducts = async () => {
  return await productRepo.getNewProducts();
};

const getProductForList = async (query) => {
  let { searchTerm, categoryId, sortBy, sortOrder, page, pageSize } = query;

  sortBy = sortBy || "price";

  sortOrder = sortOrder === "asc" ? 1 : -1;

  page = Number(page) || 1;

  pageSize = Number(pageSize) || 10;

  let filter = {};

  if (searchTerm) {
    filter.$or = [
      {
        "name.en": {
          $regex: searchTerm,
          $options: "i",
        },
      },
      {
        "name.ar": {
          $regex: searchTerm,
          $options: "i",
        },
      },
    ];
  }

  if (categoryId) {
    filter.categoryId = categoryId;
  }

  return await productRepo.getProductsForList(
    filter,
    { [sortBy]: sortOrder },
    (page - 1) * pageSize,
    pageSize,
  );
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
