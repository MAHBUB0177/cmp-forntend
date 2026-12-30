"use client";

import { useForm } from "react-hook-form";
import {ChevronDown } from "lucide-react";
import Link from "next/link";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Controller } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-xl rounded-3xl  p-10 shadow-2xl">
        <h1 className="text-center text-2xl font-bold text-gray-600">
          Create an account
        </h1>

        <p className="mt-1 text-center text-gray-500">
          Already have an account?
          <Link href={"/login"}>
            <span className="ml-1 cursor-pointer font-semibold text-[#ED5636]">
              Sign in
            </span>
          </Link>
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-2">
          {/* Name */}

          <div>
            <label className="mb-2 block text-lg font-semibold text-gray-500">
              Full Name
            </label>

            <input
              {...register("fullName", {
                required: "Name is required",
              })}
              placeholder="Your name"
              className="h-12 w-full rounded-full border border-gray-300 bg-transparent px-6 text-gray-500 outline-none transition focus:border-red-500"
            />

            {errors.fullName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}

          <div>
            <label className="mb-2 block text-lg font-semibold text-gray-500">
              Email Address
            </label>

            <input
              {...register("email", {
                required: "Email is required",
              })}
              placeholder="Your email address"
              className="h-12 w-full rounded-full border border-gray-300 bg-transparent px-6 text-gray-500 outline-none transition focus:border-red-500"
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}

          <div>
            <label className="mb-2 block text-lg font-semibold text-gray-500">
              Phone Number
            </label>

            <input
              {...register("phone", {
                required: "Phone number is required",
              })}
              placeholder="Phone Number"
              className="h-12 w-full rounded-full border border-gray-300 bg-transparent px-6 text-gray-500 outline-none transition focus:border-red-500"
            />

            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Gender */}

          <div>
            <label className="mb-2 block text-lg font-semibold text-gray-500">
              Gender
            </label>

            <div className="relative">
              <select
                {...register("gender", {
                  required: "Gender is required",
                })}
                className="h-12 w-full appearance-none rounded-full border border-gray-300 bg-transparent px-6 text-gray-500 outline-none focus:border-red-500"
              >
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>

              <ChevronDown className="absolute right-6 top-4 text-gray-500" />
            </div>

            {errors.gender && (
              <p className="mt-1 text-sm text-red-500">
                {errors.gender.message}
              </p>
            )}
          </div>

          {/* Date */}

          <div>
            <label className="mb-2 block text-lg font-semibold text-gray-500">
              Date of Birth
            </label>

            <Controller
              control={control}
              name="dob"
              rules={{
                required: "Date of birth is required",
              }}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-12 w-full justify-between rounded-full border border-gray-300 bg-transparent px-6 font-normal text-gray-500 hover:bg-transparent"
                    >
                      {field.value
                        ? format(new Date(field.value), "PPP")
                        : "Select your date of birth"}

                      <CalendarIcon className="h-5 w-5 text-gray-500" />
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) => {
                        field.onChange(date?.toISOString());
                      }}
                      captionLayout="dropdown"
                      fromYear={1950}
                      toYear={new Date().getFullYear()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              )}
            />

            {errors.dob && (
              <p className="mt-1 text-sm text-red-500">{errors.dob.message}</p>
            )}
          </div>
          {/* Terms */}
          <div className="flex items-center gap-3 py-1">
            <Controller
              control={control}
              name="terms"
              rules={{ required: true }}
              render={({ field }) => (
                <Checkbox
                  id="terms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="border-orange-500 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 text-white"
                />
              )}
            />

            <label htmlFor="terms" className="text-gray-500 cursor-pointer">
              I agree to the{" "}
              <span className="font-semibold underline">
                Terms & Conditions
              </span>
            </label>
          </div>

          {errors.terms && (
            <p className="text-sm text-red-500">
              You must accept Terms & Conditions.
            </p>
          )}

          {/* Button */}

          <button className="h-12 w-full rounded-full bg-[#ED5636] font-semibold uppercase text-white transition hover:bg-[#ED5636]">
            Sign Up
          </button>

          {/* Divider */}

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-300"></div>

            <span className="text-sm text-gray-400">OR CONTINUE WITH</span>

            <div className="h-px flex-1 bg-gray-300"></div>
          </div>

          {/* Social */}

          <div className="grid grid-cols-1 gap-5">
            <button
              type="button"
              className="h-12 rounded-full border border-gray-300 text-gray-500 flex justify-center gap-2 text-center py-3.5 hover:bg-gray-200 cursor-pointer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
                <path d="M1 1h22v22H1z" fill="none" />
              </svg>
              Google
            </button>

            {/* <button
              type="button"
              className="h-14 rounded-full border border-slate-700 text-gray-500 hover:bg-slate-800"
            >
              Facebook
            </button> */}
          </div>
        </form>
      </div>
    </div>
  );
}
