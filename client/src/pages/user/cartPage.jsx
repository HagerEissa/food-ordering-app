import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCart,
  removeFromCart,
  addToCart,
  clearCart,
  decreaseQuantity,
} from "../../redux/slices/cartSlice";
import { createOrder } from "../../redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const { cart } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const isAr = i18n.language === "ar";

  const decrease = (productId) => {
    dispatch(decreaseQuantity(productId));
  };

  const increase = (productId) => {
    dispatch(
      addToCart({
        productId,
        quantity: 1,
      })
    );
  };

  const remove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const clear = () => {
    dispatch(clearCart());
  };

  const total = cart?.totalPrice || 0;

  const [showCheckout, setShowCheckout] = useState(false);

  const [formData, setFormData] = useState({
    address: "",
    city: "",
    phone: "",
    paymentMethod: "cash",
  });

  const handleCheckout = () => {
    dispatch(
      createOrder({
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          phone: formData.phone,
        },
        paymentMethod: formData.paymentMethod,
      })
    ).then((res) => {
      if (!res.error) {
        navigate("/orders");
      }
    });
  };

  return (
    <div
      className={`min-h-screen bg-default p-4 md:p-8 ${
        isAr ? "rtl" : "ltr"
      }`}
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* TITLE */}
      <h1 className="text-2xl font-bold text-on-surface mb-6">
        🛒 {t("yourCart")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-4">
          {cart?.products?.length ? (
            cart.products.map((item) => (
              <div
                key={item.productId._id}
                className="flex gap-4 bg-surface p-3 rounded-2xl shadow-md"
              >
                {/* IMAGE */}
                <img
                  src={item.productId.imgURL}
                  className="w-24 h-24 object-cover rounded-xl"
                  alt=""
                />

                {/* INFO */}
                <div className="flex-1">
                  <h3 className="font-semibold text-on-surface">
                    {isAr
                      ? item.productId?.name?.ar
                      : item.productId?.name?.en}
                  </h3>

                  <p className="text-sm text-muted">
                    {t("quantity")}: {item.quantity}
                  </p>

                  <p className="text-sm font-bold mt-1 text-primary">
                    {item.productId.price} EGP
                  </p>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => decrease(item.productId._id)}
                      className="w-8 h-8 rounded-full bg-gray-100"
                    >
                      -
                    </button>

                    <span className="font-semibold">{item.quantity}</span>

                    <button
                      onClick={() => increase(item.productId._id)}
                      className="w-8 h-8 rounded-full bg-gray-100"
                    >
                      +
                    </button>

                    <button
                      onClick={() => remove(item.productId._id)}
                      className="ml-auto text-red-500 text-sm"
                    >
                      {t("remove")}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">
              {t("yourCartIsEmpty")}
            </p>
          )}

          <button
            onClick={clear}
            className="w-full mt-3 border border-red-500 text-red-500 py-3 rounded-xl"
          >
            {t("clearCart")}
          </button>
        </div>

        {/* RIGHT */}
        <div className="bg-surface p-5 rounded-2xl shadow-md h-fit">
          <h2 className="text-lg font-bold mb-4 text-on-surface">
            {t("orderSummary")}
          </h2>

          <div className="flex justify-between mb-2">
            <span className="text-muted">{t("subtotal")}</span>
            <span>{total} EGP</span>
          </div>

          <div className="flex justify-between mb-4">
            <span className="text-muted">{t("delivery")}</span>
            <span>20 EGP</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-lg">
            <span>{t("total")}</span>
            <span className="text-primary">{total + 20} EGP</span>
          </div>

          <button
            onClick={() => setShowCheckout(true)}
            className="w-full mt-5 bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90"
          >
            {t("checkout")}
          </button>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-5">
              {t("checkout")}
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder={t("address")}
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full border p-3 rounded-xl"
              />

              <input
                type="text"
                placeholder={t("city")}
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="w-full border p-3 rounded-xl"
              />

              <input
                type="text"
                placeholder={t("phone")}
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full border p-3 rounded-xl"
              />

              <select
                value={formData.paymentMethod}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    paymentMethod: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-xl"
              >
                <option value="cash">
                  {t("cashOnDelivery")}
                </option>

                <option value="online">
                  {t("onlinePayment")}
                </option>
              </select>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 border py-3 rounded-xl"
                >
                  {t("cancel")}
                </button>

                <button
                  onClick={handleCheckout}
                  className="flex-1 bg-primary text-white py-3 rounded-xl"
                >
                  {t("confirmOrder")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;