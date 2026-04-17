"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Compass,
  Ship,
  ChevronDown,
  PlayCircle,
  RotateCcw,
  Info,
} from "lucide-react";
import { PROLOGUE_TEXT, LOCATIONS } from "@/lib/gameData";
import { hasSave, loadSave, clearSave } from "@/lib/storage";
import { audio } from "@/lib/audio";

export default function LandingPage() {
  const [savedProgress, setSavedProgress] = useState<number>(0);
  const [hasExistingSave, setHasExistingSave] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const save = loadSave();
    if (save) {
      setSavedProgress(save.completed.length);
      setHasExistingSave(hasSave());
    }
  }, []);

  function handleReset() {
    audio.click();
    clearSave();
    setHasExistingSave(false);
    setSavedProgress(0);
    setShowConfirmReset(false);
  }

  return (
    <div className="min-h-screen bg-parchment-texture">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ink/5 via-transparent to-ink/10" />

        <motion.div
          className="absolute top-20 left-10 text-vn-red/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <Compass className="w-32 h-32" />
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-10 text-vn-red/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          <Compass className="w-24 h-24" />
        </motion.div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Compass className="w-6 h-6 text-vn-red" />
            <span className="text-ink-muted text-sm font-semibold tracking-widest uppercase">
              Sản phẩm sáng tạo — HCM202
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-black leading-tight text-ink mb-6"
          >
            Hành trình Hình thành
            <span className="block text-vn-red mt-2">
              Tư tưởng Hồ Chí Minh
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg md:text-xl text-ink-muted max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Theo chân Nguyễn Tất Thành từ Bến Nhà Rồng đến khắp năm châu, thu
            thập những mảnh ghép tinh hoa hình thành nên hệ tư tưởng vĩ đại.
          </motion.p>

          {/* Saved progress banner */}
          <AnimatePresence>
            {mounted && hasExistingSave && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-6 inline-flex flex-col sm:flex-row items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-xl border border-vn-gold/40 shadow-sm"
              >
                <div className="text-sm text-ink-muted">
                  <span className="font-semibold text-ink">
                    Tiến độ đã lưu:
                  </span>{" "}
                  <span className="text-vn-red font-bold">
                    {savedProgress}/{LOCATIONS.length}
                  </span>{" "}
                  mảnh ghép
                </div>
                <button
                  onClick={() => setShowConfirmReset(true)}
                  className="text-xs text-ink-muted underline hover:text-vn-red transition-colors"
                >
                  Xóa và chơi lại
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9, type: "spring" }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            {mounted && hasExistingSave ? (
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/map"
                  onClick={() => audio.click()}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-vn-red text-white font-bold rounded-lg shadow-xl hover:shadow-2xl transition-shadow text-lg"
                >
                  <PlayCircle className="w-5 h-5" />
                  Tiếp tục hành trình
                </Link>
              </motion.div>
            ) : (
              <motion.a
                href="#prologue"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => audio.click()}
                className="inline-flex items-center gap-2 px-8 py-4 bg-vn-red text-white font-bold rounded-lg shadow-xl hover:shadow-2xl transition-shadow text-lg"
              >
                <Ship className="w-5 h-5" />
                Bắt đầu hành trình
              </motion.a>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="text-ink-muted/50"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* Prologue Section */}
      <section
        id="prologue"
        className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-b from-parchment to-parchment-dark"
      >
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-vn-red font-semibold text-sm tracking-widest uppercase">
              Bối cảnh lịch sử
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-ink mt-3">
              Việt Nam 1858 — 1911
            </h2>
          </motion.div>

          <div className="space-y-6 text-lg leading-relaxed text-ink/90">
            {PROLOGUE_TEXT.split("\n\n").map((paragraph, i) => {
              const isQuote = paragraph.startsWith('"');
              return (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={
                    isQuote
                      ? "italic text-vn-red/90 border-l-4 border-vn-red/30 pl-4 font-medium"
                      : ""
                  }
                >
                  {paragraph}
                </motion.p>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mt-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/map"
                onClick={() => audio.click()}
                className="inline-flex items-center gap-2 px-8 py-4 bg-ink text-parchment font-bold rounded-lg shadow-lg hover:bg-ink/80 transition-colors text-lg"
              >
                <MapPin className="w-5 h-5" />
                Lên tàu — Khám phá Thế giới
              </Link>
            </motion.div>
          </motion.div>

          <div className="mt-10 text-center">
            <Link
              href="/credits"
              className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-vn-red transition-colors"
            >
              <Info className="w-4 h-4" />
              Giới thiệu & Nguồn tham khảo
            </Link>
          </div>
        </div>
      </section>

      {/* Reset confirmation modal */}
      <AnimatePresence>
        {showConfirmReset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
              onClick={() => setShowConfirmReset(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-parchment rounded-2xl p-6 max-w-sm w-full border-2 border-ink/20 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-ink mb-3">
                Xóa tiến độ?
              </h3>
              <p className="text-ink-muted text-sm mb-6">
                Bạn có chắc muốn xóa toàn bộ tiến độ đã lưu và bắt đầu lại từ
                đầu?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmReset(false)}
                  className="flex-1 py-2.5 bg-ink/10 text-ink font-semibold rounded-lg hover:bg-ink/20 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-vn-red text-white font-semibold rounded-lg hover:bg-star-red transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Xóa & Chơi lại
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
