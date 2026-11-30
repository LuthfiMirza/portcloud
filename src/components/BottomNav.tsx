"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Archive,
  Briefcase,
  FileText,
  PlaySquare,
  User,
  Crown,
} from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Beranda",
      href: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    {
      label: "Pengalaman",
      href: "/pengalaman",
      icon: Archive,
      isActive: pathname.startsWith("/pengalaman"),
    },
    {
      label: "Portofolio",
      href: "/portofolio",
      icon: Briefcase,
      isActive: pathname.startsWith("/portofolio"),
    },
    {
      label: "CV ATS",
      href: "/cv-ats",
      icon: FileText,
      hasCrown: true,
      isActive: pathname.startsWith("/cv-ats"),
    },
    {
      label: "Tips & Trick",
      href: "/tips",
      icon: PlaySquare,
      hasCrown: true,
      isActive: pathname.startsWith("/tips"),
    },
    {
      label: "Profil",
      href: "/profil",
      icon: User,
      isActive: pathname.startsWith("/profil"),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="w-full max-w-[430px] bg-white border-t border-[#E8ECFB] px-2 py-2 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.04)] pointer-events-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-0.5 rounded-2xl transition-all relative ${
                item.isActive
                  ? "bg-[#DDE1FA] text-[#4B55B9]"
                  : "text-[#8C94D8] hover:text-[#4B55B9]"
              }`}
            >
              {/* Crown indicator if premium */}
              {item.hasCrown && (
                <div className="absolute top-1 right-2.5">
                  <Crown className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                </div>
              )}

              <Icon
                className={`w-5 h-5 mb-0.5 ${
                  item.isActive ? "stroke-[2.5]" : "stroke-[1.8]"
                }`}
              />
              <span
                className={`text-[10px] leading-tight font-medium tracking-tight text-center truncate w-full ${
                  item.isActive ? "font-bold text-[#4B55B9]" : "text-[#7B84BA]"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
