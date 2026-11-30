"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Experience {
  id: string;
  role: string;
  company: string;
  dept?: string;
  category: "Magang" | "Volunteer" | "Organisasi" | "Pekerjaan" | "Prestasi";
  period: string;
  startMonth?: string;
  startYear?: string;
  endMonth?: string;
  endYear?: string;
  location: string;
  jobType: string;
  description: string;
  attachmentName?: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  iconBg: string;
  iconColor: string;
}

export interface Portfolio {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  pages: number;
  status: string;
  template: "Minimalis Portofolio" | "Simple Portofolio" | "Soft-Pink Portofolio";
  goal: string;
  selectedExpIds: string[];
}

export interface CvAts {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  pages: number;
  template: string;
  goal: string;
  selectedExpIds: string[];
}

export interface VideoTip {
  id: string;
  title: string;
  duration: string;
  level: string;
  category: "CV" | "Portofolio" | "Interview";
  description: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  rating?: number;
  reviews?: { user: string; rating: number; comment: string; date: string }[];
}

export interface UserProfile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  education: string;
  linkedin: string;
  about: string;
  skills: string[];
  isPro: boolean;
  proExpiryDate?: string;
  avatarUrl: string;
}

interface AppContextType {
  user: UserProfile;
  experiences: Experience[];
  portfolios: Portfolio[];
  cvList: CvAts[];
  videos: VideoTip[];
  portfolioDraft: {
    goal: string;
    selectedExpIds: string[];
    template: "Minimalis Portofolio" | "Simple Portofolio" | "Soft-Pink Portofolio";
  };
  cvDraft: {
    goal: string;
    selectedExpIds: string[];
  };
  setPortfolioDraft: React.Dispatch<React.SetStateAction<{
    goal: string;
    selectedExpIds: string[];
    template: "Minimalis Portofolio" | "Simple Portofolio" | "Soft-Pink Portofolio";
  }>>;
  setCvDraft: React.Dispatch<React.SetStateAction<{
    goal: string;
    selectedExpIds: string[];
  }>>;
  updateUser: (fields: Partial<UserProfile>) => void;
  togglePro: () => void;
  upgradeToPro: (packageName: string) => void;
  addExperience: (exp: Omit<Experience, "id" | "badgeBg" | "badgeText" | "badgeBorder" | "iconBg" | "iconColor">) => Experience;
  addPortfolio: (portfolio: Omit<Portfolio, "id" | "date" | "pages" | "status">) => Portfolio;
  addCv: (cv: Omit<CvAts, "id" | "date" | "pages" | "template">) => CvAts;
  addVideoReview: (videoId: string, rating: number, comment: string) => void;
}

const initialExperiences: Experience[] = [
  {
    id: "1",
    role: "Marcom Intern",
    company: "Yayasan Indonesia Nusa Mandiri",
    dept: "Staff Marcom",
    category: "Magang",
    period: "Oktober - Sekarang",
    location: "Jakarta, Indonesia",
    jobType: "Magang / Internship",
    description:
      "Menyusun perencanaan marketing untuk mendukung peningkatan engagement Universitas Nusa Mandiri. Membuat laporan kegiatan marketing secara berkala setiap bulan. Berpartisipasi sebagai delegasi dalam berbagai event marketing.",
    attachmentName: "Surat_Keterangan_Magang_Marcom.pdf",
    badgeBg: "bg-[#D1FAE5]",
    badgeText: "text-[#059669]",
    badgeBorder: "border-[#A7F3D0]",
    iconBg: "bg-[#D9F7E8]",
    iconColor: "text-[#059669]",
  },
  {
    id: "2",
    role: "Palestine Festival",
    company: "Adara Relief International",
    dept: "Ticketing",
    category: "Volunteer",
    period: "Desember 2025",
    location: "Jakarta, Indonesia",
    jobType: "Volunteer",
    description:
      "Bertanggung jawab atas manajemen registrasi dan ticketing 1.500+ pengunjung festival, rekonsiliasi data tiket harian, serta melayani pertanyaan partisipan secara responsif.",
    attachmentName: "Sertifikat_Volunteer_Adara.pdf",
    badgeBg: "bg-[#FFEDD5]",
    badgeText: "text-[#EA580C]",
    badgeBorder: "border-[#FED7AA]",
    iconBg: "bg-[#FFE8D6]",
    iconColor: "text-[#EA580C]",
  },
  {
    id: "3",
    role: "HRGA Intern",
    company: "AD Premier Office Park",
    dept: "HRGA",
    category: "Magang",
    period: "Maret - Juni 2024",
    location: "Jakarta Selatan, Indonesia",
    jobType: "Magang / Internship",
    description:
      "Mendukung persiapan dan pelaksanaan event serta operasional kegiatan kantor. Membuat penawaran dan kontrak penyewaan ruang kantor. Membantu komunikasi dan koordinasi terkait kebutuhan tenant.",
    attachmentName: "Surat_Rekomendasi_HRGA.pdf",
    badgeBg: "bg-[#D1FAE5]",
    badgeText: "text-[#059669]",
    badgeBorder: "border-[#A7F3D0]",
    iconBg: "bg-[#D9F7E8]",
    iconColor: "text-[#059669]",
  },
];

const initialPortfolios: Portfolio[] = [
  {
    id: "p1",
    title: "Portofolio Pekerjaan",
    subtitle: "Marketing Communication",
    date: "01 November 2026",
    pages: 5,
    status: "SIAP DIEKSPOR",
    template: "Simple Portofolio",
    goal: "Pekerjaan",
    selectedExpIds: ["1", "3"],
  },
];

const initialCvs: CvAts[] = [
  {
    id: "cv1",
    title: "CV Pekerjaan",
    subtitle: "Marketing Communication",
    date: "01 November 2026",
    pages: 5,
    template: "CV ATS Friendly",
    goal: "Pekerjaan",
    selectedExpIds: ["1", "3"],
  },
];

const initialVideos: VideoTip[] = [
  {
    id: "v1",
    title: "Tips Membuat CV ATS yang Baik dan Benar",
    duration: "5:24 menit",
    level: "Beginner",
    category: "CV",
    description:
      "Pelajari cara membuat CV yang sesuai dengan sistem ATS, pemilihan keyword, tata letak standar, agar peluangmu lolos seleksi semakin besar!",
    youtubeId: "BYU8VzH503w",
    rating: 4.8,
    reviews: [
      {
        user: "Budi Santoso",
        rating: 5,
        comment: "Sangat membantu, sekarang CV saya lolos screening HRD!",
        date: "28 Nov 2026",
      },
    ],
  },
  {
    id: "v2",
    title: "Tips Membuat Portofolio Profesional",
    duration: "6:12 menit",
    level: "Beginner",
    category: "Portofolio",
    description:
      "Panduan langkah demi langkah merancang portofolio profesional yang menonjolkan pencapaian dan proyek terbaikmu.",
    youtubeId: "123456",
    rating: 4.9,
  },
  {
    id: "v3",
    title: "Tips Membuat Portofolio Kreatif",
    duration: "5:30 menit",
    level: "Beginner",
    category: "Portofolio",
    description:
      "Inspirasi layout, visual storytelling, dan tips memikat client atau recruiter di bidang kreatif dan marketing.",
    youtubeId: "789012",
    rating: 4.7,
  },
  {
    id: "v4",
    title: "Tips Menjawab Interview dengan Percaya Diri",
    duration: "7:20 menit",
    level: "Beginner",
    category: "Interview",
    description:
      "Kiat mengatasi rasa gugup dan teknik STAR (Situation, Task, Action, Result) saat menjawab pertanyaan user & HRD.",
    youtubeId: "345678",
    rating: 4.9,
  },
];

const initialUser: UserProfile = {
  name: "Najwa Salsabila",
  title: "Marketing Management",
  location: "Jakarta, Indonesia",
  email: "najwasalsabila@gmail.com",
  phone: "+62 812 3456 7890",
  education: "Universitas Nusa Mandiri",
  linkedin: "linkedin.com/in/najwasalasabila",
  about:
    "Saya merupakan seorang freshgraduate S1 jurusan Manajemen yang memiliki keahlian dalam bidang digital marketing, event planning, brand communication, dan customer engagement.",
  skills: ["Marketing", "Communication", "Administration", "Public Speaking"],
  isPro: true, // Default to true so user can immediately experience both, with toggle available!
  proExpiryDate: "27 Des 2026",
  avatarUrl: "/images/avatar-najwa.png",
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const [portfolios, setPortfolios] = useState<Portfolio[]>(initialPortfolios);
  const [cvList, setCvList] = useState<CvAts[]>(initialCvs);
  const [videos, setVideos] = useState<VideoTip[]>(initialVideos);

  const [portfolioDraft, setPortfolioDraft] = useState<{
    goal: string;
    selectedExpIds: string[];
    template: "Minimalis Portofolio" | "Simple Portofolio" | "Soft-Pink Portofolio";
  }>({
    goal: "Pekerjaan",
    selectedExpIds: ["1", "3"],
    template: "Simple Portofolio",
  });

  const [cvDraft, setCvDraft] = useState<{
    goal: string;
    selectedExpIds: string[];
  }>({
    goal: "Pekerjaan",
    selectedExpIds: ["1", "3"],
  });

  // Local storage initialization
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("portcloud_user");
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedExp = localStorage.getItem("portcloud_exp");
      if (savedExp) setExperiences(JSON.parse(savedExp));

      const savedPort = localStorage.getItem("portcloud_portfolios");
      if (savedPort) setPortfolios(JSON.parse(savedPort));

      const savedCvs = localStorage.getItem("portcloud_cvs");
      if (savedCvs) setCvList(JSON.parse(savedCvs));
    } catch {
      // Ignore storage error
    }
  }, []);

  const saveToStorage = (key: string, data: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // Ignore
    }
  };

  const updateUser = (fields: Partial<UserProfile>) => {
    setUser((prev) => {
      const updated = { ...prev, ...fields };
      saveToStorage("portcloud_user", updated);
      return updated;
    });
  };

  const togglePro = () => {
    setUser((prev) => {
      const updated = { ...prev, isPro: !prev.isPro };
      saveToStorage("portcloud_user", updated);
      return updated;
    });
  };

  const upgradeToPro = (packageName: string) => {
    setUser((prev) => {
      const updated = {
        ...prev,
        isPro: true,
        proExpiryDate: packageName.includes("Life") ? "Selamanya (Lifetime)" : "07 Des 2026",
      };
      saveToStorage("portcloud_user", updated);
      return updated;
    });
  };

  const addExperience = (
    exp: Omit<Experience, "id" | "badgeBg" | "badgeText" | "badgeBorder" | "iconBg" | "iconColor">
  ): Experience => {
    const isMagang = exp.category === "Magang";
    const isVolunteer = exp.category === "Volunteer";
    const newExp: Experience = {
      ...exp,
      id: Date.now().toString(),
      badgeBg: isMagang ? "bg-[#D1FAE5]" : isVolunteer ? "bg-[#FFEDD5]" : "bg-[#EEF0FC]",
      badgeText: isMagang ? "text-[#059669]" : isVolunteer ? "text-[#EA580C]" : "text-[#4B55B9]",
      badgeBorder: isMagang ? "border-[#A7F3D0]" : isVolunteer ? "border-[#FED7AA]" : "border-[#DDE1FA]",
      iconBg: isMagang ? "bg-[#D9F7E8]" : isVolunteer ? "bg-[#FFE8D6]" : "bg-[#EEF0FC]",
      iconColor: isMagang ? "text-[#059669]" : isVolunteer ? "text-[#EA580C]" : "text-[#4B55B9]",
    };
    setExperiences((prev) => {
      const updated = [newExp, ...prev];
      saveToStorage("portcloud_exp", updated);
      return updated;
    });
    return newExp;
  };

  const addPortfolio = (portfolio: Omit<Portfolio, "id" | "date" | "pages" | "status">): Portfolio => {
    const newP: Portfolio = {
      ...portfolio,
      id: "p_" + Date.now().toString(),
      date: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" }),
      pages: 5,
      status: "SIAP DIEKSPOR",
    };
    setPortfolios((prev) => {
      const updated = [newP, ...prev];
      saveToStorage("portcloud_portfolios", updated);
      return updated;
    });
    return newP;
  };

  const addCv = (cv: Omit<CvAts, "id" | "date" | "pages" | "template">): CvAts => {
    const newCv: CvAts = {
      ...cv,
      id: "cv_" + Date.now().toString(),
      date: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" }),
      pages: 5,
      template: "CV ATS Friendly",
    };
    setCvList((prev) => {
      const updated = [newCv, ...prev];
      saveToStorage("portcloud_cvs", updated);
      return updated;
    });
    return newCv;
  };

  const addVideoReview = (videoId: string, rating: number, comment: string) => {
    setVideos((prev) =>
      prev.map((v) => {
        if (v.id === videoId) {
          const newReview = {
            user: user.name,
            rating,
            comment,
            date: "Hari ini",
          };
          const existingReviews = v.reviews || [];
          return {
            ...v,
            rating: Math.round(((v.rating || 5) * existingReviews.length + rating) / (existingReviews.length + 1) * 10) / 10,
            reviews: [newReview, ...existingReviews],
          };
        }
        return v;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        experiences,
        portfolios,
        cvList,
        videos,
        portfolioDraft,
        cvDraft,
        setPortfolioDraft,
        setCvDraft,
        updateUser,
        togglePro,
        upgradeToPro,
        addExperience,
        addPortfolio,
        addCv,
        addVideoReview,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
