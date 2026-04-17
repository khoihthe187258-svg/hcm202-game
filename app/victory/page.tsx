"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  RotateCcw,
  Heart,
  Flag,
  ScrollText,
  Mountain,
  Landmark,
  Info,
  ArrowDown,
} from "lucide-react";
import { LOCATIONS, VICTORY_MESSAGE } from "@/lib/gameData";
import { audio } from "@/lib/audio";
import { saveProgress, loadSave } from "@/lib/storage";
import { buildProfile } from "@/lib/reflectionProfile";
import type { Profile } from "@/lib/reflectionProfile";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Flag,
  ScrollText,
  Heart,
  Mountain,
  Landmark,
  Star,
};

function getStarPointPosition(index: number, radius: number) {
  const angle = (index * 72 - 90) * (Math.PI / 180);
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
  };
}

export default function VictoryPage() {
  const core = LOCATIONS.find((l) => l.id === "vietnam")!;
  const points = LOCATIONS.filter((l) => l.id !== "vietnam");

  const [profile, setProfile] = useState<Profile | null>(null);
  const mirrorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    saveProgress({ victoryReached: true });
    const t = setTimeout(() => audio.victory(), 800);
    const save = loadSave();
    setProfile(buildProfile(save?.reflections ?? {}));
    return () => clearTimeout(t);
  }, []);

  function scrollToMirror() {
    audio.click();
    mirrorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-parchment-texture flex flex-col items-center px-6 py-10">
      <div className="max-w-3xl w-full text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl md:text-4xl font-black text-ink mb-2 font-display"
          >
            Hành trình Hoàn thành
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-vn-red font-bold text-xl mb-4"
          >
            Hệ thống Tư tưởng Hồ Chí Minh
          </motion.p>
        </motion.div>

        {/* Star assembly */}
        <div className="relative mx-auto mb-10" style={{ width: 340, height: 340 }}>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,205,0,0.25) 0%, transparent 70%)",
            }}
          />

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="-170 -170 340 340"
          >
            {[0, 1, 2, 3, 4].map((i) => {
              const from = getStarPointPosition(i, 130);
              const to = getStarPointPosition((i + 2) % 5, 130);
              return (
                <motion.line
                  key={i}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#FFCD00"
                  strokeWidth="2"
                  strokeOpacity="0.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    delay: 1.8 + i * 0.15,
                    duration: 0.6,
                  }}
                />
              );
            })}
          </svg>

          {/* Core "Yêu nước": x=-48,y=-48 để bù nửa w-24 h-24, tránh xung đột với Framer transform */}
          <motion.div
            initial={{ scale: 0, opacity: 0, x: -48, y: -48 }}
            animate={{ scale: 1, opacity: 1, x: -48, y: -48 }}
            transition={{ delay: 2.5, type: "spring", stiffness: 150 }}
            className="absolute top-1/2 left-1/2 z-10"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(218,37,29,0.5)",
                  "0 0 40px rgba(255,205,0,0.8)",
                  "0 0 20px rgba(218,37,29,0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-vn-red to-star-red flex flex-col items-center justify-center text-white shadow-2xl border-4 border-vn-gold"
            >
              <Heart className="w-8 h-8 fill-white mb-1" />
              <span className="text-[10px] font-bold leading-tight text-center px-1">
                Yêu nước
              </span>
            </motion.div>
          </motion.div>

          {points.map((loc, i) => {
            const pos = getStarPointPosition(i, 130);
            const Icon = ICON_MAP[loc.icon] || Star;
            const isMarxism = loc.id === "marxism";
            // Piece là w-20 h-20 = 80px → bù -40 để tâm box trùng đỉnh sao
            const HALF = 40;

            return (
              <motion.div
                key={loc.id}
                initial={{
                  x: -HALF,
                  y: -HALF,
                  scale: 0,
                  opacity: 0,
                }}
                animate={{
                  x: pos.x - HALF,
                  y: pos.y - HALF,
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  delay: 0.8 + i * 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 80,
                  damping: 12,
                }}
                className="absolute top-1/2 left-1/2"
              >
                <motion.div
                  animate={
                    isMarxism
                      ? {
                          boxShadow: [
                            "0 0 10px rgba(255,205,0,0.3)",
                            "0 0 24px rgba(255,205,0,0.8)",
                            "0 0 10px rgba(255,205,0,0.3)",
                          ],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                  className={`
                    w-20 h-20 rounded-2xl flex flex-col items-center justify-center shadow-xl border-3 text-center p-1
                    ${
                      isMarxism
                        ? "bg-gradient-to-br from-vn-gold to-vn-red text-white border-vn-gold"
                        : "bg-white border-vn-gold/60 text-ink"
                    }
                  `}
                  style={{ borderWidth: "3px" }}
                >
                  <Icon
                    className={`w-6 h-6 mb-1 ${isMarxism ? "text-white" : "text-vn-red"}`}
                  />
                  <span className="text-[9px] font-bold leading-tight">
                    {loc.name}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Particles: bù -4 để chấm 8px cũng căn giữa */}
          {[...Array(12)].map((_, i) => {
            const dist = 140 + Math.random() * 40;
            const dx = Math.cos((i * Math.PI) / 6) * dist;
            const dy = Math.sin((i * Math.PI) / 6) * dist;
            return (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  x: -4,
                  y: -4,
                  scale: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  x: dx - 4,
                  y: dy - 4,
                  scale: [0, 1, 0],
                }}
                transition={{
                  delay: 3 + i * 0.1,
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
                className="absolute top-1/2 left-1/2 w-2 h-2 bg-vn-gold rounded-full"
              />
            );
          })}
        </div>

        {/* Core piece label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.6 }}
          className="mb-8"
        >
          <span className="inline-block text-sm text-ink-muted font-semibold">
            Lõi trung tâm:{" "}
            <span className="text-vn-red font-bold">{core.pieceName}</span>{" "}
            — điểm xuất phát của tư tưởng Hồ Chí Minh
          </span>
        </motion.div>

        {/* Victory message — rút gọn, in trên nền giấy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.3, duration: 0.6 }}
          className="bg-white/60 rounded-2xl p-6 md:p-8 border border-ink/10 mb-6 text-left"
        >
          {VICTORY_MESSAGE.split("\n\n").map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3.5 + i * 0.15 }}
              className="mb-4 last:mb-0 leading-relaxed text-ink/85"
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        {/* Xem tấm gương — chỉ hiện khi có reflection đã lưu */}
        {profile && profile.playedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.1 }}
            className="mb-10"
          >
            <motion.button
              whileHover={{ y: 3 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToMirror}
              className="inline-flex items-center gap-2 text-ink-muted hover:text-vn-red transition-colors text-sm font-semibold tracking-wide"
            >
              <span>Xem tấm gương</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.span>
            </motion.button>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/"
              onClick={() => audio.click()}
              className="inline-flex items-center gap-2 px-8 py-3 bg-ink text-parchment font-bold rounded-lg hover:bg-ink/80 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Chơi lại từ đầu
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/credits"
              onClick={() => audio.click()}
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/60 text-ink font-bold rounded-lg border border-ink/10 hover:bg-white transition-colors"
            >
              <Info className="w-5 h-5" />
              Credits & Nguồn
            </Link>
          </motion.div>
        </motion.div>

        {/* Credits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5 }}
          className="mt-12 pt-6 border-t border-ink/10 text-center"
        >
          <p className="text-xs text-ink-muted">
            Sản phẩm sáng tạo môn Tư tưởng Hồ Chí Minh (HCM202)
          </p>
          <p className="text-xs text-ink-muted mt-1">
            Nội dung tham khảo: Giáo trình Tư tưởng Hồ Chí Minh — Bộ Giáo dục
            và Đào tạo
          </p>
        </motion.div>
      </div>

      {/* ─────────────────────────────────────────────── */}
      {/* MIRROR SECTION — trầm lắng, typography văn học */}
      {/* ─────────────────────────────────────────────── */}
      {profile && profile.playedCount > 0 && (
        <section
          ref={mirrorRef}
          className="w-full max-w-2xl mx-auto mt-24 mb-16 px-2"
        >
          <div className="border-t border-ink/15 pt-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1 }}
              className="text-center mb-14"
            >
              <span className="text-xs text-ink-muted font-semibold tracking-[0.3em] uppercase">
                Phần cuối
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-ink mt-3 font-display">
                Tấm gương
              </h2>
              <p className="text-ink-muted italic mt-4 text-base">
                Sáu câu hỏi không có đáp án đúng. Đây là những gì bạn đã chọn.
              </p>
            </motion.div>

            {/* Summary trait line */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-center text-lg md:text-xl text-ink/80 font-display italic leading-relaxed mb-16 max-w-xl mx-auto"
            >
              {profile.summary}
            </motion.p>

            {/* Mirror lines — mỗi lựa chọn đối diện với một lựa chọn thật của Bác */}
            <div className="space-y-16">
              {profile.mirrors.map((line, i) => (
                <motion.div
                  key={line.locationId}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: i * 0.25 }}
                  className="relative"
                >
                  <div className="absolute -left-6 md:-left-10 top-0 text-ink-muted/40 font-display text-6xl leading-none select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="pl-0 md:pl-4">
                    <div className="text-xs text-ink-muted tracking-widest uppercase mb-3">
                      Trạm {line.locationName} — {line.pieceName}
                    </div>

                    <p className="text-ink/70 text-sm mb-2">Bạn đã chọn:</p>
                    <p className="text-ink font-display text-xl md:text-2xl leading-snug mb-6 pl-4 border-l-2 border-vn-red/40">
                      {line.playerChoiceText}
                    </p>

                    <p className="text-ink-muted text-sm mb-2 italic">
                      Hồ Chí Minh đã chọn:
                    </p>
                    <p className="text-ink/85 text-base md:text-lg leading-relaxed pl-4 border-l-2 border-vn-gold">
                      {line.mirrorHcm}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Punchline — câu đóng im lặng */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-center mt-24 pt-16 border-t border-ink/10"
            >
              <p className="text-ink/85 font-display text-2xl md:text-3xl leading-relaxed italic max-w-xl mx-auto">
                Tư tưởng Hồ Chí Minh không phải là một bài học để thuộc.
              </p>
              <p className="text-ink/85 font-display text-2xl md:text-3xl leading-relaxed italic max-w-xl mx-auto mt-6">
                Đó là một chuỗi lựa chọn — được trả giá bằng cả một đời.
              </p>
              <p className="text-ink font-display text-xl md:text-2xl leading-relaxed mt-10 max-w-lg mx-auto">
                Còn bạn, bạn sẽ lựa chọn như thế nào?
              </p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 1.5 }}
                className="text-ink-muted text-xs tracking-[0.3em] uppercase mt-16"
              >
                — Hết —
              </motion.p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
