import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchMyOrders } from "../../redux/slices/orderSlice";

const OrderPage = () => {
  const dispatch = useDispatch();

  const { orders, loading } = useSelector(
    (state) => state.orders
  );

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className="min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

      <div className="space-y-5">

        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white p-5 rounded-2xl shadow"
          >

            <div className="flex justify-between mb-4">

              <div>
                <p className="font-bold">
                  Order #{order._id.slice(-6)}
                </p>

                <p className="text-sm text-gray-500">
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </p>
              </div>

              <div>
                <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-sm">
                  {order.orderStatus}
                </span>
              </div>
            </div>

            <div className="space-y-3">

              {order.products.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-3"
                >

                  <img
                    src={item.image}
                    className="w-16 h-16 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.name.en}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-bold">
                    {item.total} EGP
                  </p>

                </div>
              ))}

            </div>

            <div className="flex justify-between mt-5 font-bold text-lg">

              <span>Total</span>

              <span>
                {order.totalPrice} EGP
              </span>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default OrderPage;