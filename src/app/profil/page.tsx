"use client";

import React, { useState } from "react";
import { MapPin, Pencil, Crown } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import NajwaAvatar from "@/components/illustrations/NajwaAvatar";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";

export default function ProfilePage() {
  const { user, updateUser, togglePro } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    title: user.title,
    location: user.location,
    email: user.email,
    phone: user.phone,
    education: user.education,
    linkedin: user.linkedin,
    about: user.about,
    skills: user.skills.join(", "),
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: editForm.name,
      title: editForm.title,
      location: editForm.location,
      email: editForm.email,
      phone: editForm.phone,
      education: editForm.education,
      linkedin: editForm.linkedin,
      about: editForm.about,
      skills: editForm.skills.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-24 select-none">
      {/* Top Header */}
      <div>
        <PageHeader
          title="Profil Saya"
          rightElement={
            <button
              onClick={togglePro}
              title="Klik untuk simulasi status Free vs Pro"
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                user.isPro
                  ? "bg-[#4B55B9] text-white shadow-xs"
                  : "bg-[#E2E5F8] text-[#717BBC]"
              }`}
            >
              <Crown
                className={`w-3.5 h-3.5 ${
                  user.isPro ? "text-[#FFD05B] fill-[#FFD05B]" : "text-[#717BBC]"
                }`}
              />
              <span>{user.isPro ? "Pro Aktif" : "Free Mode"}</span>
            </button>
          }
        />

        <div className="px-5 space-y-4">
          {/* Top Navy/Indigo Profile Card */}
          <div className="w-full bg-[#4B55B9] rounded-[24px] p-5 text-white shadow-[0_8px_20px_rgba(75,85,185,0.2)]">
            <div className="flex items-center gap-4">
              <NajwaAvatar className="w-16 h-16 border-2 border-white shadow-md shrink-0" />

              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-black tracking-tight text-white truncate">
                  {user.name}
                </h2>
                <p className="text-xs text-white/90 font-medium truncate mt-0.5">
                  {user.title}
                </p>
                <div className="flex items-center gap-1 text-[11px] text-white/80 mt-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{user.location}</span>
                </div>
              </div>
            </div>

            {/* Progress Bar: 100% lengkap */}
            <div className="mt-4 pt-2 border-t border-white/15">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#10B981] rounded-full w-full" />
              </div>
              <p className="text-[11px] text-white/90 font-semibold mt-1.5 flex items-center justify-between">
                <span>Profil 100% lengkap</span>
                {user.isPro && (
                  <span className="text-[#FFD05B] text-[10px] font-bold">
                    👑 Member Pro
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Detail Information Card */}
          <div className="w-full bg-white rounded-[24px] p-5 border border-[#E8ECFB] shadow-xs space-y-3.5 text-left">
            <div>
              <span className="text-[11px] font-semibold text-[#8C94D8] uppercase tracking-wider block">
                Email
              </span>
              <span className="text-xs font-bold text-[#1E255E] mt-0.5 block break-all">
                {user.email}
              </span>
            </div>

            <div className="pt-2 border-t border-[#F1F3FD]">
              <span className="text-[11px] font-semibold text-[#8C94D8] uppercase tracking-wider block">
                Telepon
              </span>
              <span className="text-xs font-bold text-[#1E255E] mt-0.5 block">
                {user.phone}
              </span>
            </div>

            <div className="pt-2 border-t border-[#F1F3FD]">
              <span className="text-[11px] font-semibold text-[#8C94D8] uppercase tracking-wider block">
                Pendidikan
              </span>
              <span className="text-xs font-bold text-[#1E255E] mt-0.5 block">
                {user.education}
              </span>
            </div>

            <div className="pt-2 border-t border-[#F1F3FD]">
              <span className="text-[11px] font-semibold text-[#8C94D8] uppercase tracking-wider block">
                Linkedin
              </span>
              <span className="text-xs font-bold text-[#1E255E] mt-0.5 block break-all">
                {user.linkedin}
              </span>
            </div>

            <div className="pt-2 border-t border-[#F1F3FD]">
              <span className="text-[11px] font-semibold text-[#8C94D8] uppercase tracking-wider block">
                About Me
              </span>
              <p className="text-xs text-[#323B82] leading-relaxed mt-1 font-medium">
                {user.about}
              </p>
            </div>
          </div>

          {/* Keahlian Card */}
          <div className="w-full bg-white rounded-[24px] p-5 border border-[#E8ECFB] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#1E255E]">Keahlian</h3>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="text-[#4B55B9] hover:opacity-80 cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-[#DDE1FA] text-[#4B55B9] text-xs font-bold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Edit Profil */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md cursor-pointer"
            >
              Edit Profil
            </button>
          </div>
        </div>
      </div>

      {/* Edit Profil Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-[390px] bg-white rounded-3xl p-5 max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
              <h3 className="text-base font-bold text-[#1E255E]">Edit Profil</h3>
              <button
                onClick={() => setIsEditing(false)}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-left">
              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Nama Lengkap</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Posisi / Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Lokasi</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Telepon</label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Pendidikan</label>
                <input
                  type="text"
                  value={editForm.education}
                  onChange={(e) => setEditForm({ ...editForm, education: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">Linkedin</label>
                <input
                  type="text"
                  value={editForm.linkedin}
                  onChange={(e) => setEditForm({ ...editForm, linkedin: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">About Me</label>
                <textarea
                  rows={3}
                  value={editForm.about}
                  onChange={(e) => setEditForm({ ...editForm, about: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#717BBC]">
                  Keahlian (pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={editForm.skills}
                  onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-[#E2E5F8] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#4B55B9] outline-none"
                  placeholder="Marketing, Communication, ..."
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-2.5 rounded-full border border-gray-300 text-xs font-bold text-gray-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-full bg-[#4B55B9] text-xs font-bold text-white shadow-sm"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
