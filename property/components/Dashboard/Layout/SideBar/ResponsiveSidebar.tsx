"use client";

import React, { useState, useEffect } from "react";
import DesktopSidebar from "./DesktopSidebar";
import MobileSidebar from "./MobileSidebar";

interface ResponsiveSidebarProps {
  currentPath?: string;
  onNavigate?: (href: string) => void;
  isMobileMenuOpen?: boolean;
  onMobileMenuToggle?: (isOpen: boolean) => void;
}

const ResponsiveSidebar: React.FC<ResponsiveSidebarProps> = ({
  currentPath = "/dashboard",
  onNavigate,
  isMobileMenuOpen = false,
  onMobileMenuToggle,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {!isMobile && (
        <DesktopSidebar
          currentPath={currentPath}
          onNavigate={onNavigate}
        />
      )}

      {isMobile && (
        <MobileSidebar
          isOpen={isMobileMenuOpen}
          onClose={() => onMobileMenuToggle?.(false)}
          currentPath={currentPath}
          onNavigate={onNavigate}
        />
      )}
    </>
  );
};

export default ResponsiveSidebar;