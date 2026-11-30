import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "PortCloud - Easy to Build, Ready to Shine!",
  description: "Kelola pengalamanmu dan wujudkan portofolio impianmu dengan PortCloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${plusJakartaSans.variable} font-sans antialiased bg-[#0F172A]/5 text-[#1E255E]`}>
        <AppProvider>
          <div className="min-h-screen flex justify-center bg-[#EAEEFB]">
            <main className="w-full max-w-[430px] min-h-screen bg-[#F6F7FF] relative flex flex-col shadow-[0_10px_40px_rgba(30,41,89,0.12)]">
              {children}
            </main>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
