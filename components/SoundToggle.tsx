"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { audio } from "@/lib/audio";
import { loadMuted, saveMuted } from "@/lib/storage";

export default function SoundToggle() {
  const [muted, setMuted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const initialMuted = loadMuted();
    setMuted(initialMuted);
    audio.init();
    audio.setMuted(initialMuted);

    const handleFirstInteraction = () => {
      audio.resume();
      if (!loadMuted()) {
        audio.startAmbientMusic();
      }
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
    window.addEventListener("pointerdown", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  function toggle() {
    const next = !muted;
    setMuted(next);
    saveMuted(next);
    audio.setMuted(next);
    if (next) {
      audio.stopAmbientMusic();
    } else {
      audio.resume();
      audio.startAmbientMusic();
    }
  }

  if (!mounted) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggle}
      title={muted ? "Bật âm thanh" : "Tắt âm thanh"}
      className="fixed top-4 right-4 md:top-6 md:right-6 z-[60] w-11 h-11 rounded-full bg-ink/90 text-parchment backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-ink transition-colors"
    >
      {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
    </motion.button>
  );
}
