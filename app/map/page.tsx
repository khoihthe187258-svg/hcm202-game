"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Flag,
  ScrollText,
  Heart,
  Mountain,
  Landmark,
  Star,
  Lock,
  CheckCircle2,
  Swords,
} from "lucide-react";
import { LOCATIONS } from "@/lib/gameData";
import type { Location } from "@/lib/gameData";
import LocationModal from "@/components/LocationModal";
import { loadSave, saveProgress } from "@/lib/storage";
import { audio } from "@/lib/audio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Flag,
  ScrollText,
  Heart,
  Mountain,
  Landmark,
  Star,
};

export default function MapPage() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [activeLocation, setActiveLocation] = useState<Location | null>(null);

  const allDone = completed.size === LOCATIONS.length;

  useEffect(() => {
    const save = loadSave();
    if (save?.completed?.length) {
      setCompleted(new Set(save.completed));
    }
  }, []);

  function handleComplete(locationId: string) {
    setCompleted((prev) => {
      const next = new Set([...prev, locationId]);
      saveProgress({ completed: Array.from(next) });
      audio.achievement();
      return next;
    });
  }

  function handlePinClick(loc: Location) {
    audio.click();
    setActiveLocation(loc);
  }

  function canAccess(loc: Location): boolean {
    if (loc.order === 1) return true;
    const prev = LOCATIONS.find((l) => l.order === loc.order - 1);
    return prev ? completed.has(prev.id) : true;
  }

  return (
    <div className="min-h-screen bg-parchment-texture relative overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-ink/10 bg-parchment/80 backdrop-blur-sm"
      >
        <h1 className="text-xl md:text-2xl font-bold text-ink">
          Bản đồ Hành trình
        </h1>
        <motion.div
          key={completed.size}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="flex items-center gap-2 bg-ink/10 rounded-full px-4 py-2"
        >
          <Star className="w-4 h-4 text-vn-gold fill-vn-gold" />
          <span className="text-sm font-bold text-ink">
            {completed.size} / {LOCATIONS.length} mảnh ghép
          </span>
        </motion.div>
      </motion.div>

      {/* Map area */}
      <div className="relative w-full" style={{ minHeight: "calc(100vh - 72px)" }}>
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-parchment via-parchment-dark/50 to-parchment">
          {/* Vintage world map */}
          <Image
            src="/images/vintage-world-map-web.jpg"
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.22] mix-blend-multiply select-none pointer-events-none"
          />
          {/* Warm sepia tint to harmonize the map with parchment palette */}
          <div className="absolute inset-0 bg-gradient-to-br from-parchment/40 via-transparent to-parchment-dark/30 pointer-events-none" />
          {/* Faint grid for cartographic feel */}
          <div className="absolute inset-0 opacity-[0.07]">
            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(107,78,46,0.15) 40px, rgba(107,78,46,0.15) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(107,78,46,0.15) 40px, rgba(107,78,46,0.15) 41px)",
              }}
            />
          </div>
        </div>

        {/* SVG path connecting pins */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ minHeight: "calc(100vh - 72px)" }}
        >
          {LOCATIONS.slice(0, -1).map((loc, i) => {
            const next = LOCATIONS[i + 1];
            const isActive =
              completed.has(loc.id) || loc.id === [...completed][completed.size - 1];
            return (
              <motion.line
                key={loc.id}
                x1={loc.pinPosition.left}
                y1={loc.pinPosition.top}
                x2={next.pinPosition.left}
                y2={next.pinPosition.top}
                stroke={isActive ? "#DA251D" : "#6B4E2E"}
                strokeWidth="2"
                strokeDasharray="6 6"
                strokeOpacity={isActive ? 0.6 : 0.2}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: i * 0.2 }}
              />
            );
          })}
        </svg>

        {/* Decorative compass */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-8 right-8 w-20 h-20 opacity-20"
        >
          <div className="w-full h-full border-2 border-ink rounded-full flex items-center justify-center text-ink text-xs font-bold">
            <span className="absolute -top-2">B</span>
            <span className="absolute -bottom-2">N</span>
            <span className="absolute -left-2">T</span>
            <span className="absolute -right-2">Đ</span>
            <div className="w-px h-full bg-ink/30 absolute" />
            <div className="h-px w-full bg-ink/30 absolute" />
          </div>
        </motion.div>

        {/* Location pins */}
        {LOCATIONS.map((loc, idx) => {
          const isDone = completed.has(loc.id);
          const accessible = canAccess(loc);
          const IconComp = ICON_MAP[loc.icon] || MapPin;

          return (
            <motion.button
              key={loc.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                delay: 0.3 + idx * 0.12,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={accessible && !isDone ? { scale: 1.1, y: -4 } : {}}
              whileTap={accessible && !isDone ? { scale: 0.95 } : {}}
              onClick={() => accessible && !isDone && handlePinClick(loc)}
              disabled={!accessible || isDone}
              className="absolute group z-10"
              style={{
                top: loc.pinPosition.top,
                left: loc.pinPosition.left,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div
                className={`relative flex flex-col items-center transition-opacity ${
                  !accessible ? "opacity-40" : ""
                }`}
              >
                <div
                  className={`
                    w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg border-2 transition-colors
                    ${
                      isDone
                        ? "bg-vn-gold border-vn-gold/50 animate-pulse-glow"
                        : accessible
                        ? "bg-white border-vn-red hover:bg-vn-red"
                        : "bg-ink/20 border-ink/30"
                    }
                  `}
                >
                  {isDone ? (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle2 className="w-7 h-7 text-ink" />
                    </motion.div>
                  ) : !accessible ? (
                    <Lock className="w-6 h-6 text-ink/50" />
                  ) : (
                    <IconComp className="w-7 h-7 text-vn-red group-hover:text-white transition-colors" />
                  )}
                </div>

                <div
                  className={`
                    mt-2 px-3 py-1 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap shadow-sm
                    ${
                      isDone
                        ? "bg-vn-gold text-ink"
                        : accessible
                        ? "bg-white text-ink border border-ink/10"
                        : "bg-ink/10 text-ink/40"
                    }
                  `}
                >
                  <span className="mr-1 opacity-60">{loc.order}.</span>
                  {loc.name}
                </div>

                {isDone && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[10px] text-ink-muted mt-0.5 font-medium"
                  >
                    {loc.pieceName}
                  </motion.span>
                )}
              </div>
            </motion.button>
          );
        })}

        {/* Boss gate */}
        <div
          className="absolute z-10"
          style={{
            top: "70%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <AnimatePresence mode="wait">
            {allDone ? (
              <motion.div
                key="unlocked"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/boss" onClick={() => audio.click()} className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-vn-red to-star-red flex items-center justify-center shadow-xl border-4 border-vn-gold animate-pulse-glow">
                      <Swords className="w-10 h-10 text-white" />
                    </div>
                    <span className="mt-2 px-4 py-1.5 bg-vn-red text-white text-sm font-bold rounded-lg shadow-lg">
                      Pác Bó 1941 — Boss cuối
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="locked"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full bg-ink/20 flex items-center justify-center border-4 border-ink/20">
                  <Lock className="w-10 h-10 text-ink/40" />
                </div>
                <span className="mt-2 px-4 py-1.5 bg-ink/10 text-ink/40 text-sm font-bold rounded-lg">
                  Thu thập đủ 6 mảnh để mở
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Inventory bar */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-ink/95 text-parchment px-4 py-3 border-t border-vn-gold/30">
        <div className="max-w-4xl mx-auto flex items-center gap-3 overflow-x-auto">
          <span className="text-xs font-semibold text-vn-gold whitespace-nowrap">
            Mảnh ghép:
          </span>
          {LOCATIONS.map((loc, i) => {
            const isDone = completed.has(loc.id);
            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isDone
                    ? "bg-vn-gold/20 text-vn-gold border border-vn-gold/30"
                    : "bg-white/5 text-white/30 border border-white/10"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Lock className="w-3 h-3" />
                )}
                <span className="hidden md:inline">{loc.pieceName}</span>
                <span className="md:hidden">{loc.order}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeLocation && (
          <LocationModal
            location={activeLocation}
            onClose={() => setActiveLocation(null)}
            onComplete={handleComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
