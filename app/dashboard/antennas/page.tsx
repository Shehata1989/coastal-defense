"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Letter } from "@prisma/client";

const AntennasPage = () => {
  const [letters, setLetters] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLetters = async () => {
      try {
        const response = await fetch("/api/letters");
        if (response.ok) {
          const data = await response.json();
          setLetters(data);
        }
      } catch (error) {
        console.error("Fetch letters error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLetters();
  }, []);

  const getDirectionInfo = (code: string) => {
    switch (code) {
      case "OUT":
        return {
          name: "صادر",
          color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
        };
      case "REP":
        return {
          name: "رد",
          color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
        };
      default:
        return {
          name: "وارد",
          color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
        };
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-white mb-2">الاشارات</h2>
          <p className="text-slate-400 font-medium">
            سجل المكاتبات والكتب الرسمية الصادرة والواردة.
          </p>
        </div>
        <Link
          href="/dashboard/antennas/new"
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-8 rounded-2xl transition-all shadow-lg shadow-blue-900/40 hover:scale-[1.02] active:scale-95 flex items-center gap-2 w-fit"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          إضافة اشارة جديدة
        </Link>
      </div>

      {/* Table Section */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] overflow-hidden backdrop-blur-md shadow-2xl min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 font-bold">جاري تحميل البيانات...</p>
          </div>
        ) : letters.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-slate-500">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <p className="text-slate-400 font-bold text-lg">
              لا توجد اشارات مسجلة حالياً
            </p>
            <Link
              href="/dashboard/antennas/new"
              className="text-blue-400 hover:underline font-bold"
            >
              ابدأ بإضافة أول اشارة
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-800/50 border-b border-slate-800">
                  <th className="px-6 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider">
                    الموضوع
                  </th>
                  <th className="px-4 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider">
                    رقم الشارة
                  </th>
                  <th className="px-4 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider">
                    من / إلى
                  </th>
                  <th className="px-4 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider text-center">
                    القسم
                  </th>
                  <th className="px-4 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider text-center">
                    الحالة
                  </th>
                  <th className="px-4 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider text-center">
                    النوع
                  </th>
                  <th className="px-4 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider text-center">
                    المرفقات
                  </th>
                  <th className="px-6 py-5 text-slate-300 font-black text-[11px] uppercase tracking-wider text-center">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {letters.map((letter) => {
                  const dir = getDirectionInfo(letter.direction);
                  return (
                    <tr
                      key={letter.id}
                      className="hover:bg-white/[0.03] transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <div className="flex flex-col">
                          <span className="font-bold text-white group-hover:text-blue-400 transition-colors">
                            {letter.subject}
                          </span>
                          <span className="text-[10px] text-slate-500 mt-1">
                            {new Date(letter.createdAt).toLocaleString("ar-EG")}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-5 text-slate-400 font-mono text-xs font-bold">
                        {letter.letterNumber}
                      </td>
                      <td className="px-4 py-5">
                        <div className="flex flex-col gap-1">
                          <span className="text-white text-xs font-bold">
                            {letter.to}
                          </span>
                          <span className="text-slate-500 text-[10px]">
                            {letter.from}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-5 text-center">
                        <span className="text-slate-300 text-xs font-bold bg-slate-800 px-3 py-1 rounded-lg">
                          {letter.department}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-center">
                        <div className="flex items-center justify-center">
                          <span
                            className={`w-2 h-2 rounded-full mr-2 ${
                              letter.isSent
                                ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                                : "bg-rose-500"
                            }`}
                          ></span>
                          <span
                            className={`text-[10px] font-bold ${
                              letter.isSent
                                ? "text-emerald-500"
                                : "text-rose-500"
                            }`}
                          >
                            {letter.isSent ? "تم الإرسال" : "مسودة"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-5 text-center">
                        <span
                          className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${dir.color}`}
                        >
                          {dir.name}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-center">
                        <div className="flex items-center justify-center gap-1.5 text-slate-400 bg-slate-800/50 py-1 rounded-xl">
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                            />
                          </svg>
                          <span className="font-bold text-xs">
                            {letter.attachments?.length || 0}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors text-slate-400 hover:text-white"
                            title="عرض"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </button>
                          <button
                            className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors text-slate-400 hover:text-white"
                            title="تعديل"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Section */}
        {!isLoading && letters.length > 0 && (
          <div className="p-6 bg-slate-800/30 border-t border-slate-800 flex items-center justify-between">
            <span className="text-slate-500 text-sm font-medium">
              إجمالي الاشارات: {letters.length}
            </span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-slate-800 text-slate-400 rounded-xl text-sm font-bold opacity-50 cursor-not-allowed">
                السابق
              </button>
              <button className="px-4 py-2 bg-slate-800 text-slate-400 rounded-xl text-sm font-bold opacity-50 cursor-not-allowed">
                التالي
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AntennasPage;
