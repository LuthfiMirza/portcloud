"use client";

import React, { useState, use } from "react";
import {
  Play,
  Pause,
  Volume2,
  Maximize2,
  Clock,
  BarChart2,
  Star,
  Pencil,
  Check,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import ThumbsUp3D from "@/components/illustrations/ThumbsUp3D";
import { useApp } from "@/context/AppContext";

export default function VideoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const { videos, addVideoReview } = useApp();

  const video =
    videos.find((v) => v.id === resolvedParams.id) || videos[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);
  const [rating, setRating] = useState(4);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSendReview = (e: React.FormEvent) => {
    e.preventDefault();
    addVideoReview(video.id, rating, comment);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setComment("");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-28 select-none">
      <div>
        {/* Header */}
        <PageHeader title={video.title} backHref="/tips" />

        <div className="px-5 space-y-4">
          {/* Video Player */}
          <div className="w-full bg-[#1E255E] rounded-3xl overflow-hidden shadow-md flex flex-col justify-between relative group">
            {/* Screen Canvas Area */}
            <div
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-full h-48 bg-gradient-to-tr from-[#1E255E] via-[#3B49B8] to-[#60A5FA] flex items-center justify-center relative cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg group-hover:scale-105 transition-all">
                {isPlaying ? (
                  <Pause className="w-7 h-7 text-white fill-white" />
                ) : (
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                )}
              </div>

              {/* Title overlay in video */}
              <div className="absolute top-3 left-4 text-[10px] text-white/80 font-bold uppercase tracking-wider">
                PortCloud Class
              </div>
            </div>

            {/* Video Player Controls */}
            <div className="bg-[#111827] px-4 py-2.5 flex items-center gap-3 text-white text-xs">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:text-[#FFD05B] cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
              </button>

              <span className="text-[10px] text-white/80 font-mono">
                {isPlaying ? "0:45" : "0:00"} / {video.duration.split(" ")[0]}
              </span>

              {/* Seekbar */}
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="flex-1 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-[#4B55B9]"
              />

              <Volume2 className="w-4 h-4 text-white/80" />
              <Maximize2 className="w-4 h-4 text-white/80" />
            </div>
          </div>

          {/* Video Info Card */}
          <div className="w-full bg-white rounded-3xl p-5 border border-[#E8ECFB] shadow-xs space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4B55B9] text-white text-[10px] font-bold">
              <Play className="w-2.5 h-2.5 fill-white" />
              <span>Tips &amp; Trick</span>
            </span>

            <h3 className="text-base font-black text-[#1E255E] leading-snug">
              {video.title}
            </h3>

            <div className="flex items-center gap-3 text-[11px] text-[#717BBC] font-medium pt-0.5">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {video.duration}
              </span>
              <span className="flex items-center gap-1">
                <BarChart2 className="w-3.5 h-3.5 text-[#4B55B9]" />
                {video.level}
              </span>
            </div>

            <p className="text-xs text-[#323B82] leading-relaxed pt-1 font-medium">
              {video.description}
            </p>
          </div>

          {/* Rating & Review Card */}
          <div className="w-full bg-white rounded-3xl p-5 border border-[#E8ECFB] shadow-xs flex flex-col items-center text-center">
            <ThumbsUp3D className="w-24 h-24 mb-1" />

            <h3 className="text-base font-black text-[#3B49B8]">
              Apakah video ini membantumu?
            </h3>
            <p className="text-xs text-[#717BBC] font-medium mt-1 max-w-[260px] leading-relaxed">
              Beri rating dan pendapatmu untuk kami agar bisa terus memberikan konten terbaik!
            </p>

            {/* Interactive Stars */}
            <div className="flex items-center justify-center gap-2 my-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 active:scale-95 transition-all cursor-pointer"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating
                        ? "text-[#FFD05B] fill-[#FFD05B]"
                        : "text-[#E2E5F8] fill-[#F6F7FF]"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Review Form */}
            <form onSubmit={handleSendReview} className="w-full space-y-3 mt-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4B55B9]">
                  <Pencil className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tulis Ulasan (Opsional)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#4B55B9] text-white font-extrabold text-xs hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md cursor-pointer"
              >
                {submitted ? (
                  <span className="flex items-center justify-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[3]" />
                    Ulasan Terkirim!
                  </span>
                ) : (
                  "Kirim Review"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
