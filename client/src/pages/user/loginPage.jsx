import React from "react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/slices/authSlice";
const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser(form));
    if (res.payload?.token) {
      navigate("/menu");
    }
  };

  return (
    <div
      className="
        min-h-screen
        bg-default
        flex items-center justify-center
        px-4
      "
    >
      {/* CARD */}
      <div
        className="
          w-full max-w-md
          bg-surface
          rounded-3xl
          shadow-2xl
          p-8
          relative overflow-hidden
        "
      >
        {/* TOP DECOR */}
        <div
          className="
            absolute -top-20 -right-20
            w-52 h-52
            bg-primary/20
            rounded-full blur-3xl
          "
        />

        <div
          className="
            absolute -bottom-20 -left-20
            w-52 h-52
            bg-secondary/20
            rounded-full blur-3xl
          "
        />

        {/* CONTENT */}
        <div className="relative z-10">
          {/* LOGO */}
          <div className="flex justify-center mb-6">
            <div
              className="
                w-20 h-20
                rounded-3xl
                bg-primary
                flex items-center justify-center
                text-white text-3xl
                shadow-lg
              "
            >
              🍔
            </div>
          </div>

          {/* TITLE */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-on-surface">Welcome Back</h1>

            <p className="text-muted mt-2">Login to continue ordering food</p>
          </div>

          {/* FORM */}
          <form className="space-y-5" onSubmit={handleLogin}>
            {/* EMAIL */}
            <div>
              <label className="block mb-2 text-sm font-medium text-on-surface">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  bg-white
                  border border-gray-200
                  rounded-2xl
                  px-4 py-3
                  outline-none
                  focus:border-primary
                  focus:ring-4 focus:ring-orange-100
                  transition
                "
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                value={form.email}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block mb-2 text-sm font-medium text-on-surface">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="
                    w-full
                    bg-white
                    border border-gray-200
                    rounded-2xl
                    px-4 py-3
                    pr-12
                    outline-none
                    focus:border-primary
                    focus:ring-4 focus:ring-orange-100
                    transition
                  "
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  value={form.password}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute right-4 top-1/2
                    -translate-y-1/2
                    text-muted
                  "
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* LOGIN BTN */}
            <button
              type="submit"
              className="
                w-full
                bg-primary
                hover:opacity-90
                text-white
                py-3 rounded-2xl
                font-semibold
                text-lg
                transition
                shadow-lg
              "
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-3 py-2">
              <div className="flex-1 h-[1px] bg-gray-200"></div>

              <span className="text-muted text-sm">OR</span>

              <div className="flex-1 h-[1px] bg-gray-200"></div>
            </div>

            {/* REGISTER */}
            <p className="text-center text-muted text-sm mt-6">
              Don’t have an account?{" "}
              <span
                className="text-primary font-semibold cursor-pointer"
                onClick={() => navigate("/register")}
              >
                Sign Up
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
