"use client";

import Image from "next/image";

const Topbar = () => {
  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-black/20 backdrop-blur-md border-b border-white/5 px-6 md:px-10">
      <div className="flex items-center justify-between h-full">
        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-lg">
          <div className="relative w-full group">
            <input
              type="text"
              placeholder="البحث عن كتاب أو عضو..."
              className="w-full h-10 px-12 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all group-hover:bg-white/10"
            />
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Actions & Profile */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-slate-400 hover:text-white bg-white/5 rounded-xl transition-all hover:bg-white/10">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-2 left-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#030712]"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="flex items-center gap-3 pr-4 border-r border-white/10 mr-4 rtl">
            <div className="text-left md:text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-tight">
                أحمد علي
              </p>
              <p className="text-xs text-slate-500">مدير المكتبة</p>
            </div>
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/20">
              <Image
                src="/logo.png"
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
