import Sidebar from "@/components/Dashboard/Sidebar";
import TopNavbar from "@/components/Dashboard/TopNavbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#050505] text-white">
      {/* Sidebar: Iski width fixed hai (w-64) */}
      <Sidebar />

      {/* Main Container: flex-1 lagane se ye sidebar ke bagal ki bachi space lega */}
      <div className="flex flex-col flex-1 min-w-0"> 
        <TopNavbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto scrollbar-hide p-6">
          {children}
        </main>
      </div>
    </div>
  );
}