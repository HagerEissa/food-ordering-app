import { Menu, ShoppingCart, Globe, X } from "lucide-react";

import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";

import { logout } from "../redux/slices/authSlice";

import { fetchCart } from "../redux/slices/cartSlice";

const NavbarComponent = () => {
  const { t, i18n } = useTranslation();

  const [openMenu, setOpenMenu] = useState(false);

  const { token, user } = useSelector((state) => state.auth);

  const { cart } = useSelector((state) => state.cart);

  const navigate = useNavigate();

  const dispatch = useDispatch();

  // fetch cart
  useEffect(() => {
    if (token) {
      dispatch(fetchCart());
    }
  }, [dispatch, token]);

  // RTL support
  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  // cart count
  const cartCount =
    cart?.products?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  // change language
  const changeLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";

    i18n.changeLanguage(newLang);

    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-3">
          {/* MOBILE MENU */}
          <button
            onClick={() => setOpenMenu(true)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <Menu size={22} />
          </button>

          {/* LOGO */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white text-xl shadow">
              🍔
            </div>

            <div>
              <h1 className="font-bold text-lg text-gray-800">Electro Food</h1>

              <p className="text-xs text-gray-500">Fast Delivery</p>
            </div>
          </div>
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => navigate("/")}
            className="font-medium text-gray-700 hover:text-orange-500 transition"
          >
            {t("home")}
          </button>

          <button
            onClick={() => navigate("/menu")}
            className="font-medium text-gray-700 hover:text-orange-500 transition"
          >
            {t("menu")}
          </button>

          {token && (
            <button
              onClick={() => navigate("/orders")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              {t("orders")}
            </button>
          )}

          {user?.role === "admin" && (
            <button
              onClick={() => navigate("/admin")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              Dashboard
            </button>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          {/* LANGUAGE */}
          <button
            onClick={changeLanguage}
            className="
              hidden sm:flex
              items-center
              gap-2
              px-3
              py-2
              rounded-xl
              bg-gray-100
              hover:bg-gray-200
              transition
            "
          >
            <Globe size={18} />

            <span className="text-sm font-medium">
              {i18n.language.toUpperCase()}
            </span>
          </button>

          {/* CART */}
          {token && (
            <button
              onClick={() => navigate("/cart")}
              className="relative p-2 rounded-xl bg-orange-500 text-white shadow-lg hover:opacity-90 transition"
            >
              <ShoppingCart size={20} />

              <span
                className="
                  absolute
                  -top-2
                  -right-2
                  w-5
                  h-5
                  rounded-full
                  bg-red-500
                  text-[10px]
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >
                {cartCount}
              </span>
            </button>
          )}

          {/* AUTH */}
          {token ? (
            <button
              onClick={() => {
                dispatch(logout());
                navigate("/login");
              }}
              className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
            >
              {t("logout")}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
              >
                {t("login")}
              </button>

              <button
                onClick={() => navigate("/register")}
                className="px-4 py-2 rounded-xl bg-orange-500 text-white hover:opacity-90 transition"
              >
                {t("register")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE MENU */}
      {openMenu && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden">
          <div className="w-64 h-full bg-white p-5 shadow-xl">
            {/* TOP */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">{t("menu")}</h2>

              <button onClick={() => setOpenMenu(false)}>
                <X />
              </button>
            </div>

            {/* LINKS */}
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  navigate("/");
                  setOpenMenu(false);
                }}
                className="text-left py-2 font-medium hover:text-orange-500"
              >
                {t("home")}
              </button>

              <button
                onClick={() => {
                  navigate("/menu");
                  setOpenMenu(false);
                }}
                className="text-left py-2 font-medium hover:text-orange-500"
              >
                {t("menu")}
              </button>

              {token && (
                <>
                  <button
                    onClick={() => {
                      navigate("/cart");
                      setOpenMenu(false);
                    }}
                    className="text-left py-2 font-medium hover:text-orange-500"
                  >
                    {t("cart")} ({cartCount})
                  </button>

                  <button
                    onClick={() => {
                      navigate("/orders");
                      setOpenMenu(false);
                    }}
                    className="text-left py-2 font-medium hover:text-orange-500"
                  >
                    {t("orders")}
                  </button>

                  <button
                    onClick={() => {
                      dispatch(logout());
                      navigate("/login");
                      setOpenMenu(false);
                    }}
                    className="text-left py-2 text-red-500 font-medium"
                  >
                    {t("logout")}
                  </button>
                  {user?.role === "admin" && (
                    <button
                      onClick={() => {
                        navigate("/admin");
                        setOpenMenu(false);
                      }}
                      className="text-left py-2 font-medium text-orange-500"
                    >
                      Dashboard
                    </button>
                  )}
                </>
              )}

              {!token && (
                <>
                  <button
                    onClick={() => {
                      navigate("/login");
                      setOpenMenu(false);
                    }}
                    className="text-left py-2 font-medium hover:text-orange-500"
                  >
                    {t("login")}
                  </button>

                  <button
                    onClick={() => {
                      navigate("/register");
                      setOpenMenu(false);
                    }}
                    className="text-left py-2 font-medium hover:text-orange-500"
                  >
                    {t("register")}
                  </button>
                </>
              )}

              {/* MOBILE LANG */}
              <button
                onClick={changeLanguage}
                className="mt-4 flex items-center gap-2 text-left py-2 font-medium hover:text-orange-500"
              >
                <Globe size={18} />

                {i18n.language === "en" ? "العربية" : "English"}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarComponent;
