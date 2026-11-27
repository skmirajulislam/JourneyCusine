 
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { API } from "../../../backend";
import { PulseLoader } from "react-spinners";
import { toast } from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const WelcomePopup = ({
  setDefaultPopup,
  setShowLoginPopup,
  setShowCreateUserPopup,
  setLoginEmail,
}) => {
  const [inputFocused, setInputFocused] = useState(false);
  const { handleSubmit, register, reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const handleInputFocus = () => {
    setInputFocused(true);
  };

  const handleInputBlur = () => {
    setInputFocused(false);
  };

  const handleCheckEmail = async (data) => {
    const email = data.email;
    setLoginEmail(email);
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${API}auth/check_email`,
        {
          email: email,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const responseData = response?.data;
      if (responseData?.success === 1) {
        setDefaultPopup(false);
        setShowLoginPopup(true);
      }
      if (responseData?.success === 0) {
        setDefaultPopup(false);
        setShowCreateUserPopup(true);
      }
      setTimeout(() => {
        reset();
      }, 300);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    toast.error("Currently this service is not available. Please use default email login and registration.");
  };

  const handleFacebookLogin = () => {
    toast.error("Currently this service is not available. Please use default email login and registration.");
  };

  const handleInstagramLogin = () => {
    toast.error("Currently this service is not available. Please use default email login and registration.");
  };

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* welcome option */}
      <div className="px-5 sm:px-8 pt-4">
        <h2 className="font-semibold text-xl sm:text-[22px] text-[#222222] dark:text-[#e5e7eb]">
          Welcome to Journey Cuisine
        </h2>
        <form onSubmit={handleSubmit(handleCheckEmail)}>
          <input
            type="email"
            placeholder="Email"
            className={`w-full border-[1.5px] border-[#dddddd] dark:border-[#444444] bg-white dark:bg-[#2a2a2a] text-[#222222] dark:text-[#e5e7eb] placeholder:text-[#717171] dark:placeholder:text-[#888888] p-3 rounded-xl mt-4 focus:outline-none focus:ring-2 focus:ring-[#ff385c] ${
              inputFocused ? "placeholder-shrink" : "placeholder-restore"
            }`}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            {...register("email", {
              required: true,
              onBlur: handleInputBlur,
            })}
          />
          <p className="text-xs text-[#222222] dark:text-[#e5e7eb] pt-3 mb-4 opacity-80 ml-[2px]">
            We’ll send a confirmation email to verify your email address. <br />{" "}
            <Link to="/privacy" className="font-semibold underline hover:text-[#ff385c] transition-colors">Privacy Policy</Link>
          </p>
          <button
            className={`bg-[#ff385c] hover:bg-[#d90b63] transition-all duration-300 text-white font-semibold rounded-xl p-3 w-full shadow-md disabled:bg-[#dddddd] cursor-pointer ${
              isLoading ? "cursor-not-allowed" : ""
            }`}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <PulseLoader
                color="#f7f7f7"
                size={7}
                margin={4}
                speedMultiplier={0.6}
              />
            ) : (
              "Continue"
            )}
          </button>
        </form>
      </div>

      {/* divider */}
      <div className="flex flex-row items-center px-5 sm:px-8 my-1">
        <div className="h-[1px] w-full inline-block bg-[#dddddd] dark:bg-[#333333]"></div>
        <p className="inline-block text-xs mx-3 text-[#717171] dark:text-[#a0a0a0]">or</p>
        <div className="h-[1px] w-full inline-block bg-[#dddddd] dark:bg-[#333333]"></div>
      </div>

      {/* social logins */}
      <div className="flex flex-col gap-2.5 px-5 sm:px-8 pb-4">
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex flex-row items-center justify-center gap-3 border border-[#dddddd] dark:border-[#444444] rounded-xl py-2.5 bg-white dark:bg-[#2a2a2a] hover:bg-[#f7f7f7] dark:hover:bg-[#383838] transition-colors cursor-pointer shadow-xs"
        >
          <FcGoogle size={20} />
          <span className="text-sm font-medium text-[#222222] dark:text-[#e5e7eb]">
            Continue with Google
          </span>
        </button>

        <button
          type="button"
          onClick={handleFacebookLogin}
          className="w-full flex flex-row items-center justify-center gap-3 border border-[#dddddd] dark:border-[#444444] rounded-xl py-2.5 bg-white dark:bg-[#2a2a2a] hover:bg-[#f7f7f7] dark:hover:bg-[#383838] transition-colors cursor-pointer shadow-xs"
        >
          <FaFacebook size={20} className="text-[#1877F2]" />
          <span className="text-sm font-medium text-[#222222] dark:text-[#e5e7eb]">
            Continue with Facebook
          </span>
        </button>

        <button
          type="button"
          onClick={handleInstagramLogin}
          className="w-full flex flex-row items-center justify-center gap-3 border border-[#dddddd] dark:border-[#444444] rounded-xl py-2.5 bg-white dark:bg-[#2a2a2a] hover:bg-[#f7f7f7] dark:hover:bg-[#383838] transition-colors cursor-pointer shadow-xs"
        >
          <FaInstagram size={20} className="text-[#E4405F]" />
          <span className="text-sm font-medium text-[#222222] dark:text-[#e5e7eb]">
            Continue with Instagram
          </span>
        </button>

        {/* Direct page links */}
        <div className="flex items-center justify-center gap-2 pt-2 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-100 dark:border-neutral-800">
          <span>Prefer direct page?</span>
          <Link
            to="/login"
            className="font-bold text-[#ff385c] hover:underline"
            onClick={() => window.dispatchEvent(new CustomEvent("close-auth-popup"))}
          >
            Login Page
          </Link>
          <span>•</span>
          <Link
            to="/register"
            className="font-bold text-[#ff385c] hover:underline"
            onClick={() => window.dispatchEvent(new CustomEvent("close-auth-popup"))}
          >
            Register Page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WelcomePopup;
