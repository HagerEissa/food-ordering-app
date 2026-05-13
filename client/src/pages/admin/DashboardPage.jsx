import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div
          onClick={() => navigate("/admin/products")}
          className="bg-white p-6 rounded-2xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold mb-2">
            🍔 Products
          </h2>

          <p className="text-gray-500">
            Manage menu products
          </p>
        </div>

        <div
          onClick={() => navigate("/admin/orders")}
          className="bg-white p-6 rounded-2xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold mb-2">
            📦 Orders
          </h2>

          <p className="text-gray-500">
            Track customer orders
          </p>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;