import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { PulseLoader } from "react-spinners";
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { IoAirplane } from "react-icons/io5";
import axios from "axios";
import { API } from "../backend";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSocialLogin = (provider) => {
    toast.error(
      `${provider} login is currently disabled by system policy. Please use your email/username and password.`
    );
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API}auth/log_in`, {
        email: data.emailOrUsername.trim().toLowerCase(),
        password: data.password,
      });

      const userData = response.data;
      if (userData?.success === 1) {
        setUser(userData);
        localStorage.setItem("accessToken", JSON.stringify(userData?.accessToken));
        localStorage.setItem("refreshToken", JSON.stringify(userData?.refreshToken));
        toast.success("Welcome back to Journey Cuisine!");
        navigate("/");
      } else {
        toast.error(userData?.info || "Invalid username/email or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error(
        err.response?.data?.info ||
        err.response?.data?.message ||
        "Login failed. Please check your connection."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-neutral-50 dark:bg-[#121212]">
      <div className="w-full max-w-md bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-xl p-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#ff385c] text-white flex items-center justify-center shadow-md mb-3">
            <IoAirplane size={28} className="-rotate-45" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Log in to Journey Cuisine
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Welcome back! Enter your username or email to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username / Email */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Username or Email
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-neutral-400">
                <FiUser size={16} />
              </span>
              <input
                type="text"
                placeholder="Enter username or email"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                  errors.emailOrUsername
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-neutral-300 dark:border-neutral-700"
                } bg-neutral-50/50 dark:bg-[#252525] text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff385c] transition`}
                {...register("emailOrUsername", {
                  required: "Username or email is required",
                })}
              />
            </div>
            {errors.emailOrUsername && (
              <p className="text-[11px] text-rose-500 mt-1 font-medium">
                {errors.emailOrUsername.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                Password
              </label>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-auth-popup"))}
                className="text-xs text-[#ff385c] hover:underline font-medium cursor-pointer"
              >
                Forgot?
              </button>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-neutral-400">
                <FiLock size={16} />
              </span>
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="Enter password"
                className={`w-full pl-10 pr-11 py-3 rounded-xl border ${
                  errors.password
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-neutral-300 dark:border-neutral-700"
                } bg-neutral-50/50 dark:bg-[#252525] text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff385c] transition`}
                {...register("password", {
                  required: "Password is required",
                })}
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-3.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
              >
                {passwordVisible ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[11px] text-rose-500 mt-1 font-medium">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 rounded-xl bg-[#ff385c] hover:bg-[#d90b63] disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <PulseLoader color="#ffffff" size={6} margin={3} />
            ) : (
              "Log In"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex flex-row items-center my-5">
          <div className="h-[1px] w-full bg-neutral-200 dark:bg-neutral-800"></div>
          <p className="text-xs px-3 text-neutral-400 font-medium">or</p>
          <div className="h-[1px] w-full bg-neutral-200 dark:bg-neutral-800"></div>
        </div>

        {/* Social Logins */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            className="w-full flex items-center justify-center gap-3 border border-neutral-300 dark:border-neutral-700 rounded-xl py-2.5 bg-white dark:bg-[#252525] hover:bg-neutral-50 dark:hover:bg-[#2c2c2c] transition-colors cursor-pointer text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-xs"
          >
            <FcGoogle size={18} />
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            className="w-full flex items-center justify-center gap-3 border border-neutral-300 dark:border-neutral-700 rounded-xl py-2.5 bg-white dark:bg-[#252525] hover:bg-neutral-50 dark:hover:bg-[#2c2c2c] transition-colors cursor-pointer text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-xs"
          >
            <FaFacebook size={18} className="text-[#1877F2]" />
            <span>Continue with Facebook</span>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("Instagram")}
            className="w-full flex items-center justify-center gap-3 border border-neutral-300 dark:border-neutral-700 rounded-xl py-2.5 bg-white dark:bg-[#252525] hover:bg-neutral-50 dark:hover:bg-[#2c2c2c] transition-colors cursor-pointer text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-xs"
          >
            <FaInstagram size={18} className="text-[#E4405F]" />
            <span>Continue with Instagram</span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-neutral-800 text-center">
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-[#ff385c] font-bold hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
