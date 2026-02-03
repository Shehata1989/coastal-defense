"use client";

const DashboardPage = () => {
  const stats = [
    {
      label: "إجمالي المعاملات",
      value: "1,284",
      change: "+12%",
      trend: "up",
      icon: (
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
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      color: "bg-blue-500",
    },
    {
      label: "المعاملات الواردة",
      value: "856",
      change: "+5%",
      trend: "up",
      icon: (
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
            d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
          />
        </svg>
      ),
      color: "bg-emerald-500",
    },
    {
      label: "المعاملات الصادرة",
      value: "428",
      change: "-2%",
      trend: "down",
      icon: (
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
            d="M13 8l4 4m0 0l-4 4m4-4H3m5 9a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v10a3 3 0 01-3 3H8"
          />
        </svg>
      ),
      color: "bg-amber-500",
    },
    {
      label: "المرفقات النشطة",
      value: "3,120",
      change: "+18%",
      trend: "up",
      icon: (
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
            d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
          />
        </svg>
      ),
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white mb-1">لوحة التحكم</h2>
          <p className="text-slate-400 font-medium">
            مرحباً بك مجدداً، أحمد! إليك ملخص نشاط المكتبة اليوم.
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-blue-900/40 hover:scale-[1.02] active:scale-95 flex items-center gap-2 w-fit">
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
          معاملة جديدة
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl hover:border-slate-700 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`${stat.color} p-3 rounded-2xl text-white shadow-lg`}
              >
                {stat.icon}
              </div>
              <span
                className={`text-xs font-bold px-2 py-1 rounded-full ${
                  stat.trend === "up"
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-rose-500/10 text-rose-500"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <h3 className="text-slate-400 font-bold mb-1">{stat.label}</h3>
            <p className="text-2xl font-black text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity Section (Placeholder) */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-white">آخر النشاطات</h3>
          <button className="text-blue-400 hover:text-blue-300 font-bold text-sm">
            عرض الكل
          </button>
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-slate-800"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 font-bold">
                  {item}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">
                    كتاب رسمي رقم {item * 123}
                  </h4>
                  <p className="text-slate-500 text-xs">
                    تمت الإضافة منذ {item * 2} ساعة
                  </p>
                </div>
              </div>
              <span className="bg-slate-800 text-slate-300 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                وارد
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
