"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, XCircle, ChevronRight, Award } from "lucide-react";
import type { Location, QuizQuestion } from "@/lib/gameData";
import { audio } from "@/lib/audio";
import { saveProgress } from "@/lib/storage";

type Props = {
  location: Location;
  onClose: () => void;
  onComplete: (locationId: string) => void;
};

type Phase = "narrative" | "quiz" | "reflection" | "reward";

function questionTypeLabel(type: QuizQuestion["type"]): string {
  switch (type) {
    case "content":
      return "Nội dung";
    case "application":
      return "Vận dụng";
    case "dilemma":
      return "Tình huống";
  }
}

export default function LocationModal({ location, onClose, onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>("narrative");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const [reflectionPicked, setReflectionPicked] = useState<"A" | "B" | null>(
    null
  );
  const [reflectionAcknowledged, setReflectionAcknowledged] = useState(false);

  const question: QuizQuestion = location.questions[currentQ];

  // Khi người chơi đã bấm 1 lựa chọn reflection, đợi 1 nhịp
  // rồi mới cho phép next sang reward.
  useEffect(() => {
    if (reflectionPicked && !reflectionAcknowledged) {
      const t = setTimeout(() => setReflectionAcknowledged(true), 900);
      return () => clearTimeout(t);
    }
  }, [reflectionPicked, reflectionAcknowledged]);

  function handleSelect(key: string) {
    if (selected) return;
    setSelected(key);
    setShowExplanation(true);
    if (key === question.correct) {
      setCorrectCount((c) => c + 1);
      audio.correct();
    } else {
      audio.incorrect();
    }
  }

  function handleNextQuestion() {
    audio.click();
    if (currentQ < location.questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setPhase("reflection");
    }
  }

  function handleReflectionPick(key: "A" | "B") {
    if (reflectionPicked) return;
    audio.click();
    setReflectionPicked(key);
    saveProgress({ reflections: { [location.id]: key } });
  }

  function handleReflectionNext() {
    audio.click();
    setPhase("reward");
    audio.pickup();
  }

  function handleCollect() {
    audio.click();
    onComplete(location.id);
    onClose();
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative bg-parchment border-2 border-ink/20 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-ink/10 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-ink" />
        </button>

        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="mb-6 pr-8">
            <span className="text-vn-red text-sm font-semibold tracking-widest uppercase">
              Trạm {location.order} — {location.region}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-ink mt-1">
              {location.name}
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {/* Narrative phase */}
            {phase === "narrative" && (
              <motion.div
                key="narrative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-6 border border-ink/10 bg-ink/10 shadow-md">
                  {/* Blurred fill background to handle non-16:9 images elegantly */}
                  <Image
                    src={location.image}
                    alt=""
                    aria-hidden
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover scale-110 blur-2xl opacity-60"
                  />
                  <Image
                    src={location.image}
                    alt={location.imageCaption || location.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-contain"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/30 to-transparent pt-8 pb-2 px-3">
                    <p className="text-xs text-parchment/90 font-medium leading-snug">
                      {location.imageCaption || location.name}
                    </p>
                  </div>
                </div>

                <p className="text-ink/90 text-lg leading-relaxed mb-6">
                  {location.narrative}
                </p>

                {location.quote && (
                  <motion.blockquote
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="border-l-4 border-vn-gold pl-4 py-2 mb-6 bg-vn-gold/5 rounded-r-lg"
                  >
                    <p className="italic text-ink/80 text-base leading-relaxed">
                      &ldquo;{location.quote.text}&rdquo;
                    </p>
                    <cite className="block text-sm text-ink-muted mt-2 not-italic font-semibold">
                      — {location.quote.source}
                    </cite>
                  </motion.blockquote>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    audio.click();
                    setPhase("quiz");
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-vn-red text-white font-bold rounded-lg hover:bg-star-red transition-colors"
                >
                  Trả lời câu hỏi
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            )}

            {/* Quiz phase */}
            {phase === "quiz" && (
              <motion.div
                key={`quiz-${currentQ}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-ink-muted">
                    Câu {currentQ + 1} / {location.questions.length}
                  </span>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      question.type === "dilemma"
                        ? "bg-vn-red/10 text-vn-red"
                        : "bg-ink/10 text-ink-muted"
                    }`}
                  >
                    {questionTypeLabel(question.type)}
                  </span>
                </div>

                {question.context && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-4 bg-ink/5 border-l-4 border-vn-red/40 rounded-r-lg"
                  >
                    <p className="text-ink/80 text-sm leading-relaxed italic">
                      {question.context}
                    </p>
                  </motion.div>
                )}

                <h3 className="text-lg font-bold text-ink mb-5 leading-relaxed">
                  {question.question}
                </h3>

                <div className="space-y-3 mb-6">
                  {question.options.map((opt, i) => {
                    const isSelected = selected === opt.key;
                    const isCorrect = opt.key === question.correct;
                    const showResult = showExplanation;

                    let borderClass = "border-ink/15 hover:border-ink/30";
                    let bgClass = "bg-white/50 hover:bg-white/80";

                    if (showResult && isCorrect) {
                      borderClass = "border-green-500";
                      bgClass = "bg-green-50";
                    } else if (showResult && isSelected && !isCorrect) {
                      borderClass = "border-red-400";
                      bgClass = "bg-red-50";
                    }

                    return (
                      <motion.button
                        key={opt.key}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={!selected ? { scale: 1.01, x: 2 } : {}}
                        whileTap={!selected ? { scale: 0.99 } : {}}
                        onClick={() => handleSelect(opt.key)}
                        disabled={!!selected}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-colors duration-300 ${borderClass} ${bgClass} ${
                          !selected ? "cursor-pointer" : "cursor-default"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-ink/10 text-ink font-bold text-sm">
                            {opt.key}
                          </span>
                          <span className="text-ink/90 pt-1">{opt.text}</span>
                          {showResult && isCorrect && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring" }}
                              className="ml-auto"
                            >
                              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                            </motion.div>
                          )}
                          {showResult && isSelected && !isCorrect && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="ml-auto"
                            >
                              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                            </motion.div>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-6 overflow-hidden"
                    >
                      <div
                        className={`p-4 rounded-xl border ${
                          selected === question.correct
                            ? "bg-green-50 border-green-200"
                            : "bg-red-50 border-red-200"
                        }`}
                      >
                        <p className="font-semibold mb-1 text-sm">
                          {selected === question.correct
                            ? "Chính xác"
                            : `Chưa đúng — Đáp án đúng là ${question.correct}`}
                        </p>
                        <p className="text-sm text-ink/80 leading-relaxed">
                          {question.explanation}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {showExplanation && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleNextQuestion}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-vn-red text-white font-bold rounded-lg hover:bg-star-red transition-colors"
                  >
                    {currentQ < location.questions.length - 1
                      ? "Câu tiếp theo"
                      : "Tiếp tục"}
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                )}
              </motion.div>
            )}

            {/* Reflection phase — không đúng/sai, chỉ ghi nhận */}
            {phase === "reflection" && (
              <motion.div
                key="reflection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-4">
                  <span className="text-xs font-semibold tracking-widest uppercase text-ink-muted">
                    Một câu — không có đáp án đúng
                  </span>
                </div>

                <h3 className="text-xl font-bold text-ink mb-2 leading-snug font-display">
                  {location.reflection.prompt}
                </h3>

                {location.reflection.context && (
                  <p className="text-ink/70 italic leading-relaxed mb-6">
                    {location.reflection.context}
                  </p>
                )}

                <div className="space-y-3 mb-6">
                  {location.reflection.choices.map((choice, i) => {
                    const isPicked = reflectionPicked === choice.key;
                    const isOther =
                      reflectionPicked && reflectionPicked !== choice.key;
                    return (
                      <motion.button
                        key={choice.key}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{
                          opacity: isOther ? 0.3 : 1,
                          y: 0,
                        }}
                        transition={{ delay: i * 0.12 }}
                        whileHover={
                          !reflectionPicked ? { scale: 1.01, x: 2 } : {}
                        }
                        whileTap={
                          !reflectionPicked ? { scale: 0.99 } : {}
                        }
                        onClick={() => handleReflectionPick(choice.key)}
                        disabled={!!reflectionPicked}
                        className={`w-full text-left p-5 rounded-xl border-2 transition-colors duration-300 ${
                          isPicked
                            ? "border-vn-red bg-vn-red/5"
                            : "border-ink/15 bg-white/50 hover:border-ink/30 hover:bg-white/80"
                        } ${!reflectionPicked ? "cursor-pointer" : "cursor-default"}`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm transition-colors ${
                              isPicked
                                ? "bg-vn-red text-white"
                                : "bg-ink/10 text-ink"
                            }`}
                          >
                            {choice.key}
                          </span>
                          <span className="text-ink/90 pt-1 leading-relaxed">
                            {choice.text}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {reflectionAcknowledged && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center mb-4"
                    >
                      <p className="text-sm text-ink-muted italic mb-4">
                        Đã ghi nhận.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleReflectionNext}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-parchment font-semibold rounded-lg hover:bg-ink/80 transition-colors"
                      >
                        Nhận mảnh ghép
                        <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Reward phase */}
            {phase === "reward" && (
              <motion.div
                key="reward"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 150, damping: 15 }}
                  className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-vn-gold to-vn-gold/70 rounded-2xl flex items-center justify-center animate-pulse-glow shadow-lg"
                >
                  <Award className="w-12 h-12 text-ink" />
                </motion.div>

                <div className="relative h-0">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
                      animate={{
                        opacity: [1, 0],
                        x: Math.cos((i * Math.PI) / 4) * 80,
                        y: Math.sin((i * Math.PI) / 4) * 80 - 50,
                        scale: [0, 1, 0],
                      }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="absolute left-1/2 top-0 w-2 h-2 bg-vn-gold rounded-full"
                    />
                  ))}
                </div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-bold text-ink mb-2"
                >
                  Mảnh ghép đã thu thập
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-vn-red font-semibold text-lg mb-2"
                >
                  {location.pieceName}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-ink-muted text-sm mb-8"
                >
                  Bạn trả lời đúng {correctCount}/{location.questions.length} câu
                  hỏi
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCollect}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-ink text-parchment font-bold rounded-lg hover:bg-ink/80 transition-colors"
                >
                  Quay lại bản đồ
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
