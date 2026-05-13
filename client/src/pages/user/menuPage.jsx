import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../redux/slices/categorySlice";
import { fetchProducts } from "../../redux/slices/productSlice";
import { addToCart } from "../../redux/slices/cartSlice";
import { useTranslation } from "react-i18next";

const MenuPage = () => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  const currentLang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const {
    categories = [],
    loading: categoriesLoading,
    error,
  } = useSelector((state) => state.category || {});

  const {
    products = [],
    loading: productsLoading,
  } = useSelector((state) => state.product || {});

  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const handleCategoryClick = (id) => {
    setSelectedCategory(id);

    dispatch(
      fetchProducts({
        categoryId: id,
      })
    );
  };

  const showAll = () => {
    setSelectedCategory(null);
    dispatch(fetchProducts({}));
  };

  const handleAddToCart = (productId) => {
    dispatch(
      addToCart({
        productId,
        quantity: 1,
      })
    );
  };

  return (
    <div
      className={`min-h-screen px-4 py-6 bg-default ${
        currentLang === "ar" ? "rtl" : "ltr"
      }`}
    >
      {/* TITLE */}
      <h1 className="text-2xl font-bold mb-6 text-on-surface">
        {t("menu")}
      </h1>

      {/* CATEGORIES */}
      <div className="flex gap-3 overflow-x-auto pb-2 mb-8">
        <button
          onClick={showAll}
          className={`px-4 py-2 rounded-full transition ${
            !selectedCategory
              ? "bg-black text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          {t("all")}
        </button>

        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => handleCategoryClick(cat._id)}
            className={`
              px-5 py-2 rounded-2xl
              whitespace-nowrap
              font-medium
              transition-all duration-300
              ${
                selectedCategory === cat._id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-surface text-on-surface"
              }
            `}
          >
            {currentLang === "ar"
              ? cat?.name?.ar
              : cat?.name?.en}
          </button>
        ))}
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-100 text-red-500 p-4 rounded-xl mb-4">
          {error}
        </div>
      )}

      {/* LOADING */}
      {productsLoading && <p>{t("loading")}</p>}

      {/* PRODUCTS */}
      {!productsLoading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow p-3"
            >
              {/* IMAGE */}
              <img
                src={product.imgURL}
                className="w-full h-32 object-cover rounded-lg"
                alt={product?.name?.[currentLang]}
              />

              {/* NAME */}
              <h3 className="font-semibold mt-2">
                {currentLang === "ar"
                  ? product?.name?.ar
                  : product?.name?.en}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-500">
                {currentLang === "ar"
                  ? product?.desc?.ar
                  : product?.desc?.en}
              </p>

              {/* PRICE + ADD */}
              <div className="flex justify-between mt-2 items-center">
                <span className="font-bold text-primary">
                  {product.price} EGP
                </span>

                <button
                  onClick={() => handleAddToCart(product._id)}
                  className="bg-orange-500 text-white px-3 py-1 rounded-lg hover:bg-orange-600 transition"
                >
                  {t("addToCart")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuPage;