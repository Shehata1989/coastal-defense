"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";

const TO_LOCATIONS = [
  "إدارة المدفعية",
  "الشعبة الهندسية للقوات البحرية",
  "اللواء الأول لنشات",
  "اللواء الأول مدمرات",
  "اللواء الثانى لنشات",
  "اللواء الثانى مدمرات",
  "اللواء الثانى وحدات خاصة",
  "المستشفى البحرى العام",
  "ترسانة القوات البحرية",
  "جهاز كبير مهندسى القوات البحرية",
  "جهاز مساعد القائد للشئون الفنية",
  "ش التفتيش البحرى-",
  "شعبة الإشارة و المراقبة البحرية",
  "شعبة الإمداد و التموين البحرى",
  "شعبة البحوث الفنية و المعايرة",
  "شعبة التسليح البحرى",
  "شعبة التنظيم و الإدارة",
  "شعبة الحرب الإلكترونية",
  "شعبة الشئون المالية",
  "شعبة الصواريخ و المدفعية",
  "شعبة العمليات البحرية",
  "شعبة المساحة البحرية",
  "شعبة تدريب بحرى",
  "شعبة صيانة و إصلاح الطوربيد والألغام",
  "-فرع الإستطلاع البحرى",
  "فرع الإطفاء البحري",
  "فرع الخدمات الطبية",
  "فرع الشئون المعنوية",
  "-فرع الشرطة العسكرية",
  "فرع القضاء البحرى",
  "فرع المركبات البحرى",
  "فرع المهمات البحري",
  "فرع شئون ضباط",
  "فرع نظم المعلومات",
  "فوج المقر البحرى-",
  "قاعدة 3 يوليو البحرية",
  "قاعدة إسكندرية البحرية",
  "قاعدة البحر الأحمر البحرية",
  "قاعدة السويس البحرية",
  "قاعدة برنيس البحرية",
  "قاعدة بورسعيد البحرية",
  "قيادة الأسطول الجنوبى",
  "قيادة الأسطول الشمالى",
  "قيادة القوات البحرية",
  "قيادة اللواء الأول دفاع ساحلى",
  "قيادة اللواء الأول مرور ساحلى",
  "قيادة اللواء الأول وحدات خاصة",
  "قيادة اللواء الثاني دفاع ساحلى",
  "قيادة اللواء الثانى مرور ساحلى",
  "قيادة المنشأت التعليمية",
  "قيادة الوحدات الخاصة",
  "قيادة وحدات الإنقاذ و السفن المساعدة",
  "قيادة وحدات حاملة المروحيات",
  "لواء الغواصات",
  "لواء سفن الأبرار",
  "لواء مكافحة الألغام",
  "مركز البحوث و المعايرة",
  "معهد الدراسات العليا",
];

const DEPARTMENTS = [
  "إشارة",
  "أوامر",
  "الامن",
  "التدريب",
  "التنظيم و الادارة",
  "العمليات",
  "سكرتاريه",
  "شئون ادارية",
  "شئون فنية",
  "ضباط للعلم",
  "عرض السيد القائد",
  "ل1 دسا",
  "ل2 دسا",
  "ماليات",
  "متابعة",
];

const NewLetterPage = () => {
  const [formData, setFormData] = useState({
    subject: "",
    from: "قيادة وحدات الدفاع الساحلى",
    to: "",
    letterNumber: "",
    letterDate: "",
    replyToNumber: "",
    authorizedBy: "عميد بحرى ه ح / على شرقاوى على",
    isSent: false,
    department: "",
    direction: "IN",
  });

  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setAttachments((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, String(value));
      });
      attachments.forEach((file) => {
        payload.append("files", file);
      });

      const response = await fetch("/api/letters", {
        method: "POST",
        body: payload,
      });

      if (response.ok) {
        alert("تم حفظ المكاتبة بنجاح");
        window.location.href = "/dashboard/antennas";
      } else {
        const errorData = await response.json();
        alert(`خطأ في الحفظ: ${errorData.error || "يرجى المحاولة مرة أخرى"}`);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("حدث خطأ غير متوقع");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20 px-4 sm:px-0">
      {/* Header */}
      <div className="flex items-center gap-6">
        <Link
          href="/dashboard/antennas"
          className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 hover:text-white hover:border-slate-700 transition-all group"
          title="رجوع"
        >
          <svg
            className="w-6 h-6 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
        <div>
          <h2 className="text-3xl font-black text-white mb-1">
            إضافة اشارة جديدة
          </h2>
          <p className="text-slate-400 font-medium tracking-wide">
            أدخل تفاصيل المكاتبة الرسمية الجديدة وفقاً للمتطلبات العسكرية.
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-6 md:p-10 shadow-2xl relative">
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* File Attachments Area */}
          <div className="bg-slate-950 border border-slate-800 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-6 hover:border-blue-500/30 transition-all group/upload">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover/upload:scale-110 transition-transform duration-500">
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
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-white font-black text-lg">
                  إرفاق ملفات مدعمة
                </p>
                <p className="text-slate-500 text-sm font-medium mt-1">
                  ارفع الصور أو ملفات الـ PDF الخاصة بالمكاتبة
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-black transition-all shadow-lg shadow-blue-900/40 flex items-center gap-2"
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
              اختيار المرفقات
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              className="hidden"
            />

            {/* Selected Files List */}
            {attachments.length > 0 && (
              <div className="w-full mt-6 space-y-3">
                <div className="h-px bg-slate-800 w-full mb-4"></div>
                <p className="text-slate-400 text-xs font-black mr-2">
                  الملفات المختارة ({attachments.length}):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {attachments.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between bg-slate-900 border border-slate-800 p-3 rounded-xl group/file"
                    >
                      <div
                        className="flex items-center gap-3 overflow-hidden text-right"
                        dir="rtl"
                      >
                        <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 group-hover/file:text-blue-400 transition-colors">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <span className="text-white text-xs font-bold truncate max-w-[150px]">
                          {file.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttachment(idx)}
                        className="p-1.5 hover:bg-rose-500/10 text-slate-500 hover:text-rose-500 rounded-lg transition-all"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-slate-800/50 w-full"></div>

          {/* Main Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Subject */}
            <div className="md:col-span-2 space-y-3">
              <label className="flex items-center gap-2 text-sm font-black text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                الموضوع
              </label>
              <input
                type="text"
                placeholder="أدخل موضوع الاشارة..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-bold"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
              />
            </div>

            {/* From & To */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                مـن
              </label>
              <select
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-bold appearance-none"
                value={formData.from}
                onChange={(e) =>
                  setFormData({ ...formData, from: e.target.value })
                }
              >
                <option value="قيادة وحدات الدفاع الساحلى">
                  قيادة وحدات الدفاع الساحلى
                </option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                إلـى
              </label>
              <div className="relative">
                <select
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-bold appearance-none cursor-pointer"
                  value={formData.to}
                  onChange={(e) =>
                    setFormData({ ...formData, to: e.target.value })
                  }
                  required
                >
                  <option value="" disabled>
                    اختر الجهة المرسل إليها...
                  </option>
                  {TO_LOCATIONS.map((loc, i) => (
                    <option key={i} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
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
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Letter Number & Date */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                رقم الشارة
              </label>
              <input
                type="text"
                placeholder="رقم المكاتبة..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-mono font-bold"
                value={formData.letterNumber}
                onChange={(e) =>
                  setFormData({ ...formData, letterNumber: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                تاريخ الشارة
              </label>
              <input
                type="date"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-bold scheme-dark"
                value={formData.letterDate}
                onChange={(e) =>
                  setFormData({ ...formData, letterDate: e.target.value })
                }
                required
              />
            </div>

            {/* Reply To & Authorized */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                رداً على خطاب رقم
              </label>
              <input
                type="text"
                placeholder="رقم الخطاب السابق (اختياري)..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-bold"
                value={formData.replyToNumber}
                onChange={(e) =>
                  setFormData({ ...formData, replyToNumber: e.target.value })
                }
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                الأمر بالإرسال
              </label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-5 py-4 text-blue-400 font-black cursor-default"
                value={formData.authorizedBy}
                readOnly
              />
            </div>

            {/* Department & Status */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                القسم المختص
              </label>
              <div className="relative">
                <select
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-bold appearance-none cursor-pointer"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  required
                >
                  <option value="" disabled>
                    اختر القسم...
                  </option>
                  {DEPARTMENTS.map((dept, i) => (
                    <option key={i} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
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
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-300 block pr-1">
                حالة الإرسال
              </label>
              <div
                className={`w-full bg-slate-950 border rounded-xl px-5 py-4 flex items-center justify-between cursor-pointer transition-all ${
                  formData.isSent
                    ? "border-emerald-500/50 bg-emerald-500/5"
                    : "border-slate-800"
                }`}
                onClick={() =>
                  setFormData({ ...formData, isSent: !formData.isSent })
                }
              >
                <span
                  className={`font-black text-sm ${formData.isSent ? "text-emerald-500" : "text-slate-500"}`}
                >
                  {formData.isSent ? "تم الإرسال" : "لم يتم الإرسال (مسودة)"}
                </span>
                <div
                  className={`w-10 h-5 rounded-full relative transition-all ${formData.isSent ? "bg-emerald-500" : "bg-slate-700"}`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${formData.isSent ? "right-5.5" : "right-0.5"}`}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-800 w-full"></div>

          {/* Direction Selection */}
          <div className="space-y-6">
            <label className="text-sm font-black text-slate-300 block text-center uppercase tracking-widest">
              نوع المعاملة
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[
                {
                  id: "IN",
                  label: "وارد",
                  color:
                    "peer-checked:bg-emerald-500/10 peer-checked:border-emerald-500 text-emerald-500",
                },
                {
                  id: "OUT",
                  label: "صادر",
                  color:
                    "peer-checked:bg-blue-500/10 peer-checked:border-blue-500 text-blue-500",
                },
                {
                  id: "REP",
                  label: "رد",
                  color:
                    "peer-checked:bg-amber-500/10 peer-checked:border-amber-500 text-amber-500",
                },
              ].map((type) => (
                <label key={type.id} className="cursor-pointer group">
                  <input
                    type="radio"
                    name="direction"
                    value={type.id}
                    className="peer hidden"
                    checked={formData.direction === type.id}
                    onChange={(e) =>
                      setFormData({ ...formData, direction: e.target.value })
                    }
                  />
                  <div
                    className={`flex flex-col items-center justify-center p-5 bg-slate-950 border border-slate-800 rounded-2xl transition-all group-hover:border-slate-600 ${type.color}`}
                  >
                    <span className="text-lg font-black">{type.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-8 flex flex-col sm:flex-row items-center gap-4 border-t border-slate-800">
            <button
              type="submit"
              className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-500 text-white font-black py-5 px-8 rounded-xl transition-all shadow-xl shadow-blue-900/30 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3 text-lg"
            >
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
                  d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 002-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                />
              </svg>
              {isSubmitting ? "جاري الحفظ..." : "حفظ الاشارة فى السجل"}
            </button>
            <Link
              href="/dashboard/antennas"
              className="w-full sm:w-fit bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-5 px-10 rounded-xl transition-all flex items-center justify-center text-lg"
            >
              إلغاء
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewLetterPage;
