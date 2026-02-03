"use client";

import Image from "next/image";
import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

const LoginPage = () => {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 mesh-gradient">
      {/* Background Animated Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob [animation-delay:2s]"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob [animation-delay:4s]"></div>

      <div className="relative w-full max-w-md">
        {/* Login Card */}
        <div className="glass-dark p-8 rounded-3xl backdrop-blur-2xl border border-white/10 shadow-2xl space-y-8">
          <div className="flex flex-col items-center space-y-2">
            <div className="relative w-20 h-20 mb-2 animate-float">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl text-center">
              نظام إدارة المكتبات
            </h1>
            <p className="text-slate-400 text-sm font-medium">
              وحدات الدفاع الساحلي
            </p>
          </div>

          {/* Login Form Component */}
          <LoginForm />

          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <Link
              href="/auth/forgot-password"
              className="hover:text-amber-400 transition-colors"
            >
              هل نسيت كلمة المرور؟
            </Link>
            <Link
              href="/auth/register"
              className="hover:text-blue-400 transition-colors"
            >
              قم بإنشاء حساب جديد
            </Link>
          </div>
        </div>

        {/* Footer info */}
        <p className="mt-8 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} جميع الحقوق محفوظة - قيادة وحدات الدفاع
          الساحلي
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
