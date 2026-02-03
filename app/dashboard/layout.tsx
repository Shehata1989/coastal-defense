import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";


export const metadata = {
  title: "لوحة التحكم",
  description: "لوحة التحكم",
  keywords: ["لوحة التحكم", "الاشارات", "المرفقات", "الاقسام", "النوع", "الحالة", "الاجراءات"],
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-[#030712] mesh-gradient">
      {/* Sidebar - Fixed on the right for RTL */}
      <Sidebar />

      <main className="md:pr-72 flex flex-col min-h-screen">
        <Topbar />
        <div className="flex-1 p-6 md:p-10">{children}</div>
      </main>
    </div>
  );
}
