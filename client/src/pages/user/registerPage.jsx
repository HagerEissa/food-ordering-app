import { useState } from "react";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/slices/authSlice";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(form));
    if (res.meta.requestStatus === "fulfilled") {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-default)] flex items-center justify-center p-4">
      {/* CARD */}
      <div className="w-full max-w-md bg-[var(--surface)] rounded-3xl shadow-2xl p-8">
        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-3xl shadow-lg mb-4">
            🍔
          </div>

          <h1 className="text-3xl font-bold text-[var(--color-on-surface)]">
            Create Account
          </h1>

          <p className="text-[var(--color-muted)] mt-2">
            Join us and order your favorite food
          </p>
        </div>

        {/* FORM */}
        <form className="space-y-5" onSubmit={handleRegister}>
          {/* NAME */}
          <div>
            <label className="text-sm font-medium text-[var(--color-on-surface)]">
              Full Name
            </label>

            <div className="mt-2 relative">
              <User
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                value={form.name}
                placeholder="Enter your full name"
                className="
                  w-full
                  pl-11
                  pr-4
                  py-3
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  outline-none
                  focus:border-[var(--color-primary)]
                  focus:ring-2
                  focus:ring-orange-100
                  transition
                "
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-[var(--color-on-surface)]">
              Email
            </label>

            <div className="mt-2 relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                value={form.email}
                placeholder="Enter your email"
                className="
                  w-full
                  pl-11
                  pr-4
                  py-3
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  outline-none
                  focus:border-[var(--color-primary)]
                  focus:ring-2
                  focus:ring-orange-100
                  transition
                "
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium text-[var(--color-on-surface)]">
              Password
            </label>

            <div className="mt-2 relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                value={form.password}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="
                  w-full
                  pl-11
                  pr-11
                  py-3
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  outline-none
                  focus:border-[var(--color-primary)]
                  focus:ring-2
                  focus:ring-orange-100
                  transition
                "
              />

              <button
                disabled={loading}
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="
              w-full
              bg-[var(--color-primary)]
              hover:opacity-90
              text-white
              font-semibold
              py-3
              rounded-xl
              shadow-lg
              transition
            "
          >
            Create Account
          </button>
        </form>

        {/* FOOTER */}
        <p className="text-center text-sm text-[var(--color-muted)] mt-6">
          Already have an account?{" "}
          <span
            className="text-[var(--color-primary)] font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
