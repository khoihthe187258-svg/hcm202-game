"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { audio } from "@/lib/audio";
import { saveProgress } from "@/lib/storage";
import {
  DndContext,
  useDraggable,
  useDroppable,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  Cog,
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronRight,
  Shield,
  GripVertical,
} from "lucide-react";
import { BOSS_FILTERS, LOCATIONS } from "@/lib/gameData";

type GameState = "intro" | "filter" | "gameover" | "complete";
type DragItem = "TRUE" | "FALSE";

function DraggableCard({
  value,
  disabled,
}: {
  value: DragItem;
  disabled: boolean;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `card-${value}`,
    data: { value },
    disabled,
  });

  const isTrue = value === "TRUE";

  return (
    <motion.div
      ref={setNodeRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isDragging ? 0 : 1, y: 0 }}
      whileHover={!disabled ? { scale: 1.03, y: -2 } : {}}
      {...attributes}
      {...listeners}
      className={`
        relative p-6 rounded-xl border-3 font-bold text-xl select-none
        ${
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "cursor-grab active:cursor-grabbing"
        }
        ${
          isTrue
            ? "bg-green-50 border-green-400 text-green-700"
            : "bg-red-50 border-red-400 text-red-700"
        }
        shadow-lg transition-colors
      `}
      style={{ borderWidth: "3px" }}
    >
      <div className="absolute top-2 left-2 text-ink-muted/40">
        <GripVertical className="w-4 h-4" />
      </div>
      <div className="flex flex-col items-center gap-2">
        {isTrue ? (
          <CheckCircle2 className="w-8 h-8" />
        ) : (
          <XCircle className="w-8 h-8" />
        )}
        {isTrue ? "ĐÚNG" : "SAI"}
      </div>
      <div className="mt-3 text-[10px] font-medium text-ink-muted text-center">
        Kéo vào ống lọc ↑
      </div>
    </motion.div>
  );
}

function CardPreview({ value }: { value: DragItem }) {
  const isTrue = value === "TRUE";
  return (
    <div
      className={`
        p-6 rounded-xl border-3 font-bold text-xl shadow-2xl
        ${isTrue ? "bg-green-100 border-green-500 text-green-700" : "bg-red-100 border-red-500 text-red-700"}
        rotate-3
      `}
      style={{ borderWidth: "3px" }}
    >
      <div className="flex flex-col items-center gap-2">
        {isTrue ? (
          <CheckCircle2 className="w-8 h-8" />
        ) : (
          <XCircle className="w-8 h-8" />
        )}
        {isTrue ? "ĐÚNG" : "SAI"}
      </div>
    </div>
  );
}

function FilterSlot({
  isOver,
  hasAnswer,
  answerValue,
  correct,
}: {
  isOver: boolean;
  hasAnswer: boolean;
  answerValue: DragItem | null;
  correct: boolean;
}) {
  const { setNodeRef } = useDroppable({ id: "filter-slot" });

  let slotClass = "border-ink/20 bg-ink/5";
  if (isOver) slotClass = "border-vn-gold bg-vn-gold/20 scale-105";
  if (hasAnswer && correct) slotClass = "border-green-500 bg-green-100";
  if (hasAnswer && !correct) slotClass = "border-red-500 bg-red-100";

  return (
    <motion.div
      ref={setNodeRef}
      animate={{
        scale: isOver ? 1.05 : 1,
        boxShadow: isOver
          ? "0 0 30px rgba(255, 205, 0, 0.6)"
          : "0 0 0 rgba(255, 205, 0, 0)",
      }}
      className={`
        relative border-4 border-dashed rounded-2xl p-8 transition-colors min-h-[140px] flex items-center justify-center
        ${slotClass}
      `}
    >
      {hasAnswer && answerValue ? (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="text-center"
        >
          <div
            className={`text-4xl font-black mb-1 ${correct ? "text-green-700" : "text-red-700"}`}
          >
            {answerValue === "TRUE" ? "ĐÚNG" : "SAI"}
          </div>
          <div className="text-sm text-ink-muted">
            {correct ? "✓ Lọc thành công" : "✗ Lọc thất bại"}
          </div>
        </motion.div>
      ) : (
        <div className="text-center text-ink-muted">
          <Cog
            className={`w-10 h-10 mx-auto mb-2 ${isOver ? "animate-spin text-vn-gold" : ""}`}
          />
          <p className="text-sm font-medium">
            {isOver ? "Thả vào đây!" : "Kéo thẻ ĐÚNG/SAI vào ống lọc"}
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default function BossPage() {
  const [state, setState] = useState<GameState>("intro");
  const [currentFilter, setCurrentFilter] = useState(0);
  const [selected, setSelected] = useState<DragItem | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isOver, setIsOver] = useState(false);
  const [activeId, setActiveId] = useState<DragItem | null>(null);

  const filter = BOSS_FILTERS[currentFilter];
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 5 } })
  );

  function handleDragStart(e: DragStartEvent) {
    setActiveId((e.active.data.current as { value: DragItem })?.value ?? null);
  }

  function handleDragEnd(e: DragEndEvent) {
    setActiveId(null);
    setIsOver(false);
    if (selected !== null) return;
    if (e.over?.id !== "filter-slot") return;
    const value = (e.active.data.current as { value: DragItem })?.value;
    if (!value) return;
    setSelected(value);
    setShowExplanation(true);
    const correct = (value === "TRUE") === filter.correct;
    if (correct) {
      audio.correct();
    } else {
      audio.incorrect();
    }
  }

  function handleDragOver(e: DragOverEvent) {
    setIsOver(e.over?.id === "filter-slot");
  }

  function handleNext() {
    audio.click();
    const correct = (selected === "TRUE") === filter.correct;
    if (!correct) {
      setState("gameover");
      audio.explosion();
      return;
    }

    if (currentFilter < BOSS_FILTERS.length - 1) {
      setCurrentFilter((c) => c + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setState("complete");
      saveProgress({ bossComplete: true });
      audio.achievement();
    }
  }

  function handleRetry() {
    audio.click();
    setCurrentFilter(0);
    setSelected(null);
    setShowExplanation(false);
    setState("filter");
  }

  const isCorrect = selected ? (selected === "TRUE") === filter.correct : false;

  return (
    <div className="min-h-screen bg-parchment-texture flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-ink/10">
        <div>
          <span className="text-vn-red text-sm font-semibold tracking-widest uppercase">
            Pác Bó — 28/1/1941
          </span>
          <h1 className="text-xl md:text-2xl font-bold text-ink">
            Cỗ máy Lắp ráp — Nhân tố Chủ quan
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-vn-red" />
          <span className="text-sm font-bold text-ink">Boss cuối</span>
        </div>
      </div>

      {/* Collected pieces bar */}
      <div className="px-6 py-3 bg-ink/5 border-b border-ink/10">
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="text-xs font-semibold text-ink-muted whitespace-nowrap">
            6 mảnh đã thu thập:
          </span>
          {LOCATIONS.map((loc, i) => (
            <motion.span
              key={loc.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex-shrink-0 px-3 py-1 bg-vn-gold/20 text-ink text-xs font-medium rounded-full border border-vn-gold/30"
            >
              {loc.pieceName}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="max-w-2xl w-full">
          <AnimatePresence mode="wait">
            {/* Intro */}
            {state === "intro" && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                className="text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-ink/80 to-ink rounded-2xl flex items-center justify-center shadow-xl"
                >
                  <Cog className="w-14 h-14 text-vn-gold" />
                </motion.div>

                <h2 className="text-3xl font-bold text-ink mb-4">
                  Cỗ máy Lắp ráp
                </h2>
                <p className="text-ink/80 text-lg leading-relaxed max-w-lg mx-auto mb-4">
                  Bạn đã thu thập đủ 6 mảnh ghép tinh hoa. Nhưng để lắp ráp thành
                  Hệ thống Tư tưởng Hồ Chí Minh, cỗ máy cần <strong>lọc tạp
                  chất</strong> bằng Nhân tố Chủ quan.
                </p>
                <div className="bg-vn-red/10 rounded-xl p-4 mb-8 max-w-md mx-auto border border-vn-red/20">
                  <p className="text-vn-red font-bold text-sm">
                    ⚠ Luật chơi: 4 lượt lọc — KÉO thẻ ĐÚNG/SAI vào ống lọc. Sai
                    1 câu = Máy nổ (Game Over).
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    audio.click();
                    setState("filter");
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-vn-red text-white font-bold rounded-lg shadow-lg hover:bg-star-red transition-colors text-lg"
                >
                  <Zap className="w-5 h-5" />
                  Khởi động Cỗ máy
                </motion.button>
              </motion.div>
            )}

            {/* Filter questions */}
            {state === "filter" && (
              <motion.div
                key={`filter-${currentFilter}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
              >
                {/* Progress */}
                <div className="flex items-center gap-2 mb-6">
                  {BOSS_FILTERS.map((f, i) => (
                    <motion.div
                      key={f.id}
                      animate={{
                        backgroundColor:
                          i < currentFilter
                            ? "#FFCD00"
                            : i === currentFilter
                              ? "#DA251D"
                              : "rgba(43, 24, 16, 0.1)",
                      }}
                      className="flex-1 h-2 rounded-full"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-ink-muted">
                    Lượt lọc {currentFilter + 1} / {BOSS_FILTERS.length}
                  </span>
                  <span className="text-xs px-3 py-1 bg-vn-red/10 text-vn-red rounded-full font-bold">
                    {filter.theme}
                  </span>
                </div>

                {/* Statement box */}
                <motion.div
                  className="bg-ink rounded-xl p-6 mb-6 border-2 border-ink/50 shadow-inner relative overflow-hidden"
                  animate={
                    showExplanation && !isCorrect
                      ? { x: [-4, 4, -4, 4, 0] }
                      : {}
                  }
                  transition={{ duration: 0.4 }}
                >
                  {/* Scanline effect */}
                  <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,205,0,0.3) 2px, rgba(255,205,0,0.3) 3px)",
                    }}
                  />
                  <div className="text-parchment/80 text-sm mb-2 font-medium relative">
                    Phát biểu:
                  </div>
                  <p className="text-parchment text-lg md:text-xl font-medium leading-relaxed relative">
                    &ldquo;{filter.statement}&rdquo;
                  </p>
                </motion.div>

                <DndContext
                  sensors={sensors}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDragOver={handleDragOver}
                >
                  {/* Filter slot */}
                  <div className="mb-6">
                    <FilterSlot
                      isOver={isOver}
                      hasAnswer={selected !== null}
                      answerValue={selected}
                      correct={isCorrect}
                    />
                  </div>

                  {/* Draggable cards */}
                  {!showExplanation && (
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <DraggableCard value="TRUE" disabled={!!selected} />
                      <DraggableCard value="FALSE" disabled={!!selected} />
                    </div>
                  )}

                  <DragOverlay>
                    {activeId && <CardPreview value={activeId} />}
                  </DragOverlay>
                </DndContext>

                {/* Explanation */}
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`p-4 rounded-xl border mb-6 ${
                          isCorrect
                            ? "bg-green-50 border-green-200"
                            : "bg-red-50 border-red-200"
                        }`}
                      >
                        <p className="font-bold mb-1 text-sm">
                          {isCorrect
                            ? "✓ Lọc thành công! Tạp chất đã được loại bỏ."
                            : "✗ Lọc thất bại! Cỗ máy sắp nổ..."}
                        </p>
                        <p className="text-sm text-ink/80">
                          {filter.explanation}
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleNext}
                        className={`w-full flex items-center justify-center gap-2 py-3 font-bold rounded-lg transition-colors ${
                          isCorrect
                            ? "bg-vn-gold text-ink hover:bg-vn-gold/80"
                            : "bg-vn-red text-white hover:bg-star-red"
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            {currentFilter < BOSS_FILTERS.length - 1
                              ? "Lượt lọc tiếp theo"
                              : "Hoàn thành lắp ráp!"}
                            <ChevronRight className="w-5 h-5" />
                          </>
                        ) : (
                          "Xem kết quả..."
                        )}
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Game Over */}
            {state === "gameover" && (
              <motion.div
                key="gameover"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <motion.div
                  animate={{
                    rotate: [0, -10, 10, -10, 10, 0],
                    scale: [1, 1.2, 1, 1.2, 1],
                  }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl mb-6"
                >
                  💥
                </motion.div>
                <h2 className="text-3xl font-bold text-vn-red mb-4">
                  Cỗ máy đã nổ!
                </h2>
                <p className="text-ink/80 text-lg mb-2">
                  Bạn đã chọn sai ở lượt lọc &quot;{filter.theme}&quot;.
                </p>
                <p className="text-ink-muted text-sm mb-8 max-w-md mx-auto">
                  Nhân tố chủ quan của Hồ Chí Minh đòi hỏi tư duy độc lập, sáng
                  tạo, phê phán — không sao chép máy móc. Hãy thử lại!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-vn-red text-white font-bold rounded-lg shadow-lg hover:bg-star-red transition-colors text-lg"
                >
                  <RotateCcw className="w-5 h-5" />
                  Thử lại
                </motion.button>
              </motion.div>
            )}

            {/* Complete */}
            {state === "complete" && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.8 }}
                  className="text-6xl mb-6"
                >
                  ✨
                </motion.div>
                <h2 className="text-3xl font-bold text-ink mb-4">
                  Lắp ráp thành công!
                </h2>
                <p className="text-ink/80 text-lg mb-8">
                  Cỗ máy đã lọc sạch tạp chất và lắp ráp thành công Hệ thống Tư
                  tưởng Hồ Chí Minh!
                </p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/victory"
                    onClick={() => audio.click()}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-vn-red to-vn-gold text-white font-bold rounded-lg shadow-lg transition-all text-lg"
                  >
                    Xem kết quả
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
