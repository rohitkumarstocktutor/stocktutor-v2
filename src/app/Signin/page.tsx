"use client";
import React, { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { TextField, Button, InputAdornment } from "@mui/material";
import ForgotPasswordPopup from "./ForgotPasswordPopup";
import OtpVerificationPopup from "./OtpVerificationPopup";
import ResetPasswordPopup from "./ResetPasswordPopup";
import Link from "next/link";
import Image from "next/image";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const LoginPage: React.FC = () => {
  const { data: session, status } = useSession();
  const [showForgotPassword, setShowForgotPassword] = useState<boolean>(false);
  const [showOtpVerification, setShowOtpVerification] =
    useState<boolean>(false);
  const [showResetPassword, setShowResetPassword] = useState<boolean>(false);

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const redirecturl = useSearchParams().get("callbackUrl");
  const navigate = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      if (redirecturl) {
        navigate.push(redirecturl);
      } else {
        navigate.push("/");
      }
    }
  }, [status, navigate]);

  const handleForgotPasswordNext = (email: string) => {
    setShowForgotPassword(false);
    setShowOtpVerification(true);
  };

  const handleOtpVerificationNext = (email: string, otp: string) => {
    setShowOtpVerification(false);
    setShowResetPassword(true);
  };

  const handleResetPassword:any = (
    newPassword: string,
    confirmPassword: string
  ) => {
    setShowResetPassword(false);
  };

  const handleSubmit = async () => {
    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill out all the fields.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (response?.error) {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: response?.error || "Failed to login. Please try again.",
        });
        return;
      }

      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: "Welcome back!",
      });

      const redirectUrl = new URLSearchParams(window.location.search).get(
        "redirect"
      );
      if (redirectUrl) {
        navigate.push(redirectUrl);
      } else {
        navigate.push("/");
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        "An unexpected error occurred. Please try again later.";
      Swal.fire({
        icon: "error",
        title: "Error",
        text: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div
      className="bg-cover bg-center w-screen h-screen flex items-center justify-start"
      style={{ backgroundImage: 'url("/hero.png")' }}
    >
      <div className="flex flex-col items-center gap-1 p-8 sm:p-8 md:p-10 lg:p-8 w-full max-w-md md:ml-[10%] lg:ml-[10%]">
        <Image
          src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png"
          alt=""
          height={1080}
          width={1920}
          className="h-10 w-auto"
        />
        <p className="font-alfa-slab-one text-xl text-center text-white max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
          You are 1 step away to achieve your{" "}
          <span className="text-yellow-400">financial freedom</span>
        </p>
        {/* Replaced Box with div */}
        <div
          className="flex flex-col w-full items-start gap-4"
          onKeyDown={handleKeyDown}
        >
          <TextField
            className="w-full bg-black bg-opacity-70 rounded-md mb-2"
            label="Email Address"
            variant="filled"
            value={email}
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
            InputProps={{
              style: {
                color: "white",
              },
              autoComplete: "off",
            }}
            InputLabelProps={{
              style: {
                color: "rgba(255, 255, 255, 0.7)",
              },
            }}
          />
          <TextField
            className="w-full bg-black bg-opacity-70 rounded-md mb-4"
            label="Enter Password"
            variant="filled"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              style: {
                color: "white",
              },
              endAdornment: (
                <InputAdornment position="end">
                  <div
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="cursor-pointer"
                  >
                    {showPassword ? (
                      <FaEyeSlash color="white" />
                    ) : (
                      <FaEye color="white" />
                    )}
                  </div>
                </InputAdornment>
              ),
              autoComplete: "new-password",
            }}
            InputLabelProps={{
              style: {
                color: "rgba(255, 255, 255, 0.7)",
              },
            }}
          />
        </div>

        <div className="flex gap-2 w-full justify-end mt-4 mb-4">
          <p
            className="text-yellow-400 text-xs cursor-pointer"
            onClick={() => setShowForgotPassword(true)}
          >
            Forgot Password?
          </p>
        </div>

        <Button
          className={`w-full py-2 mb-4 ${
            isSubmitting ? "bg-gray-200" : "bg-yellow-400"
          }`}
          variant="contained"
          onClick={handleSubmit}
          disabled={isSubmitting}
          sx={{
            color: "#01233C",
          }}
        >
          {isSubmitting ? "Submitting..." : "Sign in"}
        </Button>

        <p className="text-white text-xs mt-4">
          Don&apos;t have an account?{" "}
          <Link href="/Signup">
            <span className="text-yellow-400"> Sign up</span>
          </Link>
        </p>
      </div>

      {showForgotPassword && (
        <ForgotPasswordPopup
          onClose={() => setShowForgotPassword(false)}
          onNext={handleForgotPasswordNext}
          onEmailSubmit={(enteredEmail: string) => setEmail(enteredEmail)}
        />
      )}
      {showOtpVerification && (
        <OtpVerificationPopup
          email={email}
          onClose={() => setShowOtpVerification(false)}
          onNext={handleOtpVerificationNext}
          onResendOtp={() => {
            console.log("Resend OTP");
          }}
        />
      )}
      {showResetPassword && (
        <ResetPasswordPopup
          email={email}
          onClose={() => setShowResetPassword(false)}
          onReset={handleResetPassword}
        />
      )}
    </div>
  );
};

export default LoginPage;
