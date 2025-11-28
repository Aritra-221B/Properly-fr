"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import ResponsiveSidebar from "@/components/Dashboard/Layout/SideBar/ResponsiveSidebar";
import TopBar from "@/components/Dashboard/Layout/TopBar/TopBar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">

      <ResponsiveSidebar
        currentPath={pathname}
        onNavigate={router.push}
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuToggle={setIsMobileMenuOpen}
      />

      <div className="flex flex-col flex-1">

        {/* Sticky TopBar */}
        <TopBar onMenuClick={() => setIsMobileMenuOpen(true)} />

        {/* Scrollable content area */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}