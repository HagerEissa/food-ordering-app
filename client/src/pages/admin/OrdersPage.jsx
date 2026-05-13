import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchAllOrders,
  updateOrderStatus,
} from "../../redux/slices/orderSlice";

const OrdersPage = () => {
  const dispatch = useDispatch();

  const { orders } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatus = (orderId, status) => {
    dispatch(
      updateOrderStatus({
        orderId,
        status,
      })
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-8">
        Orders Management
      </h1>

      <div className="space-y-5">

        {orders?.map((order) => (
          <div
            key={order._id}
            className="bg-white p-5 rounded-2xl shadow"
          >

            <div className="flex justify-between items-center">

              <div>
                <h2 className="font-bold text-lg">
                  Order #{order._id.slice(-6)}
                </h2>

                <p className="text-gray-500">
                  {order.shippingAddress.address}
                </p>
              </div>

              <div className="font-bold text-orange-500">
                {order.orderStatus}
              </div>
            </div>

            {/* PRODUCTS */}
            <div className="mt-4 space-y-2">

              {order.products.map((item) => (
                <div
                  key={item.productId}
                  className="flex justify-between"
                >
                  <span>
                    {item.name.en} x {item.quantity}
                  </span>

                  <span>
                    {item.total} EGP
                  </span>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="mt-4 font-bold">
              Total: {order.totalPrice} EGP
            </div>

            {/* STATUS */}
            <div className="mt-5 flex gap-3 flex-wrap">

              <button
                onClick={() =>
                  handleStatus(order._id, "confirmed")
                }
                className="px-4 py-2 rounded-xl bg-blue-500 text-white"
              >
                Confirm
              </button>

              <button
                onClick={() =>
                  handleStatus(order._id, "preparing")
                }
                className="px-4 py-2 rounded-xl bg-yellow-500 text-white"
              >
                Preparing
              </button>

              <button
                onClick={() =>
                  handleStatus(order._id, "on_the_way")
                }
                className="px-4 py-2 rounded-xl bg-purple-500 text-white"
              >
                On The Way
              </button>

              <button
                onClick={() =>
                  handleStatus(order._id, "delivered")
                }
                className="px-4 py-2 rounded-xl bg-green-500 text-white"
              >
                Delivered
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default OrdersPage;