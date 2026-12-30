"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl  p-8 shadow-xl">
        {/* Heading */}

        <h1 className="text-center text-2xl font-bold text-gray-600">
          Welcome Back
        </h1>

        <p className="mt-2 text-center text-gray-500">Sign in to continue</p>

        {/* Form */}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          {/* Email */}

          <div>
            <label className="mb-2 block font-medium text-gray-500">
              Email Address
            </label>

            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />

              <input
                type="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full rounded-full border border-gray-300 bg-transparent py-3 pl-12 pr-4 text-gray-600 outline-none focus:border-red-500"
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}

          <div>
            <label className="mb-2 block font-medium text-gray-500">
              Password
            </label>

            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
                className="w-full rounded-full border border-gray-300 bg-transparent py-3 pl-12 pr-12 text-gray-600 outline-none focus:border-red-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember */}

          <div className="flex items-center justify-end">
            {/* <label className="flex items-center gap-2 text-sm text-gray-500">
              <input type="checkbox" {...register("remember")} />
              Remember me
            </label> */}

            <button
              type="button"
              className="text-sm text-[#ED5636] hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          {/* Login */}

          <Button
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            onClick={() => router.push("/verify-otp")}
            className="w-full rounded-full bg-[#ED5636] py-5 font-semibold text-white transition hover:bg-[#ED5636] cursor-pointer"
          >
            Login
          </Button>

          {/* Divider */}

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-300"></div>

            <span className="text-sm text-gray-400">OR</span>

            <div className="h-px flex-1 bg-gray-300"></div>
          </div>

          {/* Google */}

          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-300 py-3 text-gray-500 transition hover:bg-gray-200 cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path
                fill="#FFC107"
                d="M43.6 20.5H42V20H24v8h11.3C33.6 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12S17.4 12 24 12c3 0 5.8 1.1 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
              />
              <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.2-8l-6.6 5.1C9.6 39.6 16.2 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.3 5.5-6.3 7.1l6.3 5.3C39.8 36.7 44 31 44 24c0-1.3-.1-2.3-.4-3.5z"
              />
            </svg>
            Continue with Google
          </button>

          <Link href={"/registration"}>
            <p className="text-center text-gray-400">
              Don't have an account?{" "}
              <span className="cursor-pointer font-semibold text-[#ED5636] hover:underline">
                Sign Up
              </span>
            </p>
          </Link>
        </form>
      </div>
    </div>
  );
}
