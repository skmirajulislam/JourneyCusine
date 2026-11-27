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

const Register = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordVal = watch("password");

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Split username or assign firstName/lastName
      const trimmedUser = data.username.trim();
      const parts = trimmedUser.split(" ");
      const firstName = parts[0] || trimmedUser;
      const lastName = parts.slice(1).join(" ") || "User";

      const payload = {
        name: {
          firstName,
          lastName,
        },
        emailId: data.email.trim().toLowerCase(),
        password: data.password,
        birthDate: "2000-01-01",
        country: "India",
        countryCode: "IN",
        currency: "INR",
      };

      const response = await axios.post(`${API}auth/sign_up`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      const responseData = response?.data;
      if (responseData?.success === 1) {
        setUser(responseData);
        localStorage.setItem("accessToken", JSON.stringify(responseData?.accessToken));
        localStorage.setItem("refreshToken", JSON.stringify(responseData?.refreshToken));
        toast.success("Account created successfully! Welcome to Journey Cuisine.");
        navigate("/");
      } else {
        toast.error(responseData?.info || "Registration failed. Try again.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      toast.error(
        err.response?.data?.info ||
        err.response?.data?.response?.info ||
        err.response?.data?.message ||
        "Failed to register user. Please check your network."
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
            Create an Account
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Join Journey Cuisine to explore unique stays and authentic regional foods.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Username / Full Name
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-neutral-400">
                <FiUser size={16} />
              </span>
              <input
                type="text"
                placeholder="e.g. John Doe"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                  errors.username
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-neutral-300 dark:border-neutral-700"
                } bg-neutral-50/50 dark:bg-[#252525] text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff385c] transition`}
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 2,
                    message: "Username must be at least 2 characters",
                  },
                })}
              />
            </div>
            {errors.username && (
              <p className="text-[11px] text-rose-500 mt-1 font-medium">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Email Address
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-neutral-400">
                <FiMail size={16} />
              </span>
              <input
                type="email"
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                  errors.email
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-neutral-300 dark:border-neutral-700"
                } bg-neutral-50/50 dark:bg-[#252525] text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff385c] transition`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-rose-500 mt-1 font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Create Password */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Create Password
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-neutral-400">
                <FiLock size={16} />
              </span>
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="At least 6 characters"
                className={`w-full pl-10 pr-11 py-3 rounded-xl border ${
                  errors.password
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-neutral-300 dark:border-neutral-700"
                } bg-neutral-50/50 dark:bg-[#252525] text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff385c] transition`}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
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

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Confirm Password
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-neutral-400">
                <FiLock size={16} />
              </span>
              <input
                type={confirmVisible ? "text" : "password"}
                placeholder="Re-enter password"
                className={`w-full pl-10 pr-11 py-3 rounded-xl border ${
                  errors.confirmPassword
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-neutral-300 dark:border-neutral-700"
                } bg-neutral-50/50 dark:bg-[#252525] text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff385c] transition`}
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (val) =>
                    val === passwordVal || "Passwords do not match",
                })}
              />
              <button
                type="button"
                onClick={() => setConfirmVisible(!confirmVisible)}
                className="absolute right-3.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
              >
                {confirmVisible ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-[11px] text-rose-500 mt-1 font-medium">
                {errors.confirmPassword.message}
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
              "Create Account"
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
            onClick={() => toast.error("Google sign-up is currently disabled. Please register with your email.")}
            className="w-full flex items-center justify-center gap-3 border border-neutral-300 dark:border-neutral-700 rounded-xl py-2.5 bg-white dark:bg-[#252525] hover:bg-neutral-50 dark:hover:bg-[#2c2c2c] transition-colors cursor-pointer text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-xs"
          >
            <FcGoogle size={18} />
            <span>Sign up with Google</span>
          </button>

          <button
            type="button"
            onClick={() => toast.error("Facebook sign-up is currently disabled. Please register with your email.")}
            className="w-full flex items-center justify-center gap-3 border border-neutral-300 dark:border-neutral-700 rounded-xl py-2.5 bg-white dark:bg-[#252525] hover:bg-neutral-50 dark:hover:bg-[#2c2c2c] transition-colors cursor-pointer text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-xs"
          >
            <FaFacebook size={18} className="text-[#1877F2]" />
            <span>Sign up with Facebook</span>
          </button>

          <button
            type="button"
            onClick={() => toast.error("Instagram sign-up is currently disabled. Please register with your email.")}
            className="w-full flex items-center justify-center gap-3 border border-neutral-300 dark:border-neutral-700 rounded-xl py-2.5 bg-white dark:bg-[#252525] hover:bg-neutral-50 dark:hover:bg-[#2c2c2c] transition-colors cursor-pointer text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-xs"
          >
            <FaInstagram size={18} className="text-[#E4405F]" />
            <span>Sign up with Instagram</span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-neutral-800 text-center">
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#ff385c] font-bold hover:underline"
            >
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
