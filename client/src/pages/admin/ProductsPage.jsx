import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  addProduct,
  deleteProduct,
} from "../../redux/slices/productSlice";

const AdminProductsPage = () => {
  const dispatch = useDispatch();

  const { products } = useSelector(
    (state) => state.product,
  );

  const [formData, setFormData] = useState({
    "name.en": "",
    "name.ar": "",
    "desc.en": "",
    "desc.ar": "",
    price: "",
    stock: "",
    categoryId: "",
    productImage: null,
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addProduct(formData));
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">

      <h1 className="text-3xl font-bold mb-8">
        Products Dashboard
      </h1>

      {/* ADD PRODUCT */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow mb-10 grid gap-4"
      >

        <input
          type="text"
          name="name.en"
          placeholder="English Name"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="text"
          name="name.ar"
          placeholder="Arabic Name"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="text"
          name="desc.en"
          placeholder="English Description"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="text"
          name="desc.ar"
          placeholder="Arabic Description"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="text"
          name="categoryId"
          placeholder="Category ID"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          type="file"
          name="productImage"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <button
          className="bg-orange-500 text-white py-3 rounded-xl"
        >
          Add Product
        </button>
      </form>

      {/* PRODUCTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-2xl shadow p-4"
          >

            <img
              src={product.imgURL}
              className="w-full h-52 object-cover rounded-xl"
            />

            <h2 className="font-bold text-lg mt-3">
              {product.name.en}
            </h2>

            <p className="text-gray-500">
              {product.price} EGP
            </p>

            <p className="text-sm">
              Stock: {product.stock}
            </p>

            <button
              onClick={() =>
                dispatch(deleteProduct(product._id))
              }
              className="mt-4 w-full bg-red-500 text-white py-2 rounded-xl"
            >
              Delete
            </button>

          </div>
        ))}

      </div>
    </div>
  );
};

export default AdminProductsPage;