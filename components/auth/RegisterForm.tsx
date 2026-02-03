"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, { message: "اسم المستخدم يجب أن يكون 3 أحرف على الأقل" }),
    email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
    password: z
      .string()
      .min(6, { message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمات المرور غير متطابقة",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const RegisterForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    // Simulate API call
    console.log("Register Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        {/* Username Field */}
        <div className="space-y-1">
          <div className="relative group">
            <input
              {...register("username")}
              type="text"
              placeholder="اسم المستخدم"
              className={`w-full h-12 px-12 bg-white/5 border ${
                errors.username ? "border-red-500/50" : "border-white/10"
              } rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${
                errors.username
                  ? "focus:ring-red-500/30"
                  : "focus:ring-blue-500/50"
              } transition-all duration-300 group-hover:bg-white/10`}
            />
            <svg
              className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                errors.username
                  ? "text-red-400"
                  : "text-slate-500 group-focus-within:text-blue-400"
              } transition-colors`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          {errors.username && (
            <p className="text-red-400 text-xs mt-1 mr-2 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-400"></span>
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-1">
          <div className="relative group">
            <input
              {...register("email")}
              type="email"
              placeholder="البريد الإلكتروني"
              className={`w-full h-12 px-12 bg-white/5 border ${
                errors.email ? "border-red-500/50" : "border-white/10"
              } rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${
                errors.email
                  ? "focus:ring-red-500/30"
                  : "focus:ring-blue-500/50"
              } transition-all duration-300 group-hover:bg-white/10`}
            />
            <svg
              className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                errors.email
                  ? "text-red-400"
                  : "text-slate-500 group-focus-within:text-blue-400"
              } transition-colors`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          {errors.email && (
            <p className="text-red-400 text-xs mt-1 mr-2 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-400"></span>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1">
          <div className="relative group">
            <input
              {...register("password")}
              type="password"
              placeholder="كلمة المرور"
              className={`w-full h-12 px-12 bg-white/5 border ${
                errors.password ? "border-red-500/50" : "border-white/10"
              } rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${
                errors.password
                  ? "focus:ring-red-500/30"
                  : "focus:ring-blue-500/50"
              } transition-all duration-300 group-hover:bg-white/10`}
            />
            <svg
              className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                errors.password
                  ? "text-red-400"
                  : "text-slate-500 group-focus-within:text-blue-400"
              } transition-colors`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1 mr-2 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-400"></span>
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-1">
          <div className="relative group">
            <input
              {...register("confirmPassword")}
              type="password"
              placeholder="تأكيد كلمة المرور"
              className={`w-full h-12 px-12 bg-white/5 border ${
                errors.confirmPassword ? "border-red-500/50" : "border-white/10"
              } rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${
                errors.confirmPassword
                  ? "focus:ring-red-500/30"
                  : "focus:ring-blue-500/50"
              } transition-all duration-300 group-hover:bg-white/10`}
            />
            <svg
              className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                errors.confirmPassword
                  ? "text-red-400"
                  : "text-slate-500 group-focus-within:text-blue-400"
              } transition-colors`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-400 text-xs mt-1 mr-2 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-400"></span>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`relative w-full h-12 ${
          isLoading
            ? "bg-blue-800 opacity-70"
            : "bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600"
        } text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transform transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-500/50 overflow-hidden group`}
      >
        <span
          className={`relative z-10 flex items-center justify-center gap-2 ${isLoading ? "animate-pulse" : ""}`}
        >
          {isLoading ? "جاري التسجيل..." : "إنشاء حساب"}
          {!isLoading && (
            <svg
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 16l-4-4m0 0l4-4m-4 4h14"
              />
            </svg>
          )}
        </span>
        <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-shimmer"></div>
      </button>
    </form>
  );
};

export default RegisterForm;
