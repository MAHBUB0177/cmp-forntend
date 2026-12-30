"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function VerifyOTP() {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      otp: "",
    },
  });

  const [seconds, setSeconds] = useState(300);

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const minutes = String(Math.floor(seconds / 60)).padStart(1, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center p-5 ">
      <Card className="w-full  max-w-md rounded-3xl   shadow-xl">
        <CardContent className="px-4 md:px-10 py-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-gray-500">Verify OTP</h2>

              <p className="text-gray-500 text-lg leading-6">
                We've sent a 6-digit code to your phone.
                <br />
                Code expires in 5 minutes.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-center font-semibold text-gray-500">
                Enter OTP Code
              </p>

              <Controller
                name="otp"
                control={control}
                rules={{
                  required: "OTP is required",
                  minLength: {
                    value: 6,
                    message: "OTP must be 6 digits",
                  },
                }}
                render={({ field }) => (
                  <InputOTP
                    maxLength={6}
                    value={field.value}
                    onChange={field.onChange}
                  >
                    <InputOTPGroup className="mx-auto gap-0">
                      {[0, 1, 2, 3, 4, 5].map((index) => (
                        <InputOTPSlot
                          key={index}
                          index={index}
                          className="
                            h-12
                            w-12
                            border
                            border-gray-500
                            bg-transparent
                            text-xl
                            text-gary-500
                            first:rounded-l-xl
                            last:rounded-r-xl
                            data-[active=true]:border-[#ED5636]
                            data-[active=true]:ring-[#ED5636]
                          "
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />

              {errors.otp && (
                <p className="text-center text-sm text-red-500">
                  {errors.otp.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <p className="text-gray-500">Didn't receive the code?</p>

              <button
                type="button"
                className="font-semibold text-red-500 hover:text-red-600"
                disabled={seconds !== 0}
              >
                {seconds === 0 ? "Resend OTP" : `Resend in ${minutes}:${secs}`}
              </button>
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-full bg-[#ED5636] text-md font-semibold hover:bg-[#ED5636] cursor-pointer"
            >
              Verify OTP
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
