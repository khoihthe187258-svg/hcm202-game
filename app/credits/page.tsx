"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  Image as ImageIcon,
  Music,
  Users,
  Heart,
  ExternalLink,
} from "lucide-react";
import { audio } from "@/lib/audio";

const TECH_STACK = [
  { name: "Next.js 16", desc: "React framework với App Router", url: "https://nextjs.org" },
  { name: "TypeScript", desc: "Type-safe JavaScript", url: "https://www.typescriptlang.org" },
  { name: "Tailwind CSS v4", desc: "Utility-first styling", url: "https://tailwindcss.com" },
  { name: "Framer Motion", desc: "Production-ready animations", url: "https://www.framer.com/motion" },
  { name: "@dnd-kit", desc: "Drag & drop accessible toolkit", url: "https://dndkit.com" },
  { name: "Lucide Icons", desc: "Bộ icon MIT license", url: "https://lucide.dev" },
  { name: "Google Fonts", desc: "Playfair Display + Be Vietnam Pro", url: "https://fonts.google.com" },
];

const CONTENT_SOURCES = [
  {
    title: "Giáo trình Tư tưởng Hồ Chí Minh",
    desc: "Bộ Giáo dục và Đào tạo — NXB Chính trị Quốc gia Sự thật",
    note: "Chương 1: Cơ sở, quá trình hình thành và phát triển tư tưởng Hồ Chí Minh",
  },
  {
    title: "Hồ Chí Minh toàn tập",
    desc: "NXB Chính trị Quốc gia — Sự thật (15 tập)",
    note: "Nguồn các trích dẫn chính thức của Chủ tịch Hồ Chí Minh",
  },
  {
    title: "Văn kiện Đảng toàn tập",
    desc: "Tham khảo bối cảnh lịch sử và quá trình thành lập Đảng Cộng sản Việt Nam",
    note: "",
  },
];

const SECTIONS = [
  {
    id: "content",
    icon: BookOpen,
    title: "Nội dung học thuật",
    children: (
      <div className="space-y-4">
        {CONTENT_SOURCES.map((s) => (
          <div
            key={s.title}
            className="p-4 bg-white/50 rounded-xl border border-ink/10"
          >
            <h4 className="font-bold text-ink">{s.title}</h4>
            <p className="text-sm text-ink-muted mt-1">{s.desc}</p>
            {s.note && (
              <p className="text-xs text-vn-red/80 italic mt-1">{s.note}</p>
            )}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "tech",
    icon: Code2,
    title: "Công nghệ sử dụng",
    children: (
      <div className="grid sm:grid-cols-2 gap-3">
        {TECH_STACK.map((t) => (
          <a
            key={t.name}
            href={t.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-3 bg-white/50 rounded-xl border border-ink/10 hover:border-vn-red/30 hover:bg-white/80 transition-colors"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-ink">{t.name}</span>
              <ExternalLink className="w-3 h-3 text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-xs text-ink-muted mt-0.5">{t.desc}</p>
          </a>
        ))}
      </div>
    ),
  },
  {
    id: "images",
    icon: ImageIcon,
    title: "Hình ảnh",
    children: (
      <div className="space-y-3 text-sm text-ink/80">
        <p>
          Mỗi trạm học được minh họa bằng một hình ảnh tư liệu/lịch sử tương
          ứng với chủ đề: Việt Nam cuối XIX, Nho giáo, Phật giáo, Lão giáo,
          Phương Tây (Pháp — Mỹ) và Liên Xô. Ảnh nền bản đồ thế giới kiểu cổ
          (vintage) được dùng trong màn Bản đồ Hành trình để tạo ngữ cảnh địa
          lý cho các trạm.
        </p>
        <p className="text-ink-muted">
          Ảnh được đặt tại{" "}
          <code className="px-1.5 py-0.5 bg-ink/10 rounded text-xs">
            public/images/
          </code>{" "}
          và ưu tiên nguồn <strong>public domain / Creative Commons</strong>{" "}
          (Wikimedia Commons, Bảo tàng Hồ Chí Minh, Thông tấn xã Việt Nam,
          Báo Nhân Dân). Hiển thị trong game sử dụng kỹ thuật{" "}
          <code className="px-1.5 py-0.5 bg-ink/10 rounded text-xs">
            next/image
          </code>{" "}
          với khung 16:9 cố định và hiệu ứng blur-fill cho các ảnh tỉ lệ khác,
          giữ trọn vẹn nội dung ảnh.
        </p>
        <p className="text-xs text-vn-red italic">
          Lưu ý: nếu sử dụng lại ảnh của người dùng hiện tại, vui lòng kiểm
          tra lại giấy phép gốc trước khi tái phát hành.
        </p>
      </div>
    ),
  },
  {
    id: "audio",
    icon: Music,
    title: "Âm thanh",
    children: (
      <div className="space-y-3 text-sm text-ink/80">
        <p>
          Toàn bộ hiệu ứng âm thanh (click, đúng/sai, thành tựu, nổ, chiến
          thắng) và nhạc nền ambient được <strong>tổng hợp trực tiếp</strong>{" "}
          bằng Web Audio API — không dùng file nhạc bên ngoài.
        </p>
        <p className="text-ink-muted">
          Điều này giúp game nhẹ, load nhanh, không phụ thuộc asset ngoài, và
          miễn phí bản quyền hoàn toàn.
        </p>
      </div>
    ),
  },
  {
    id: "purpose",
    icon: Users,
    title: "Mục đích",
    children: (
      <div className="space-y-3 text-sm text-ink/80">
        <p>
          Đây là <strong>sản phẩm sáng tạo</strong> của môn học{" "}
          <strong>HCM202 — Tư tưởng Hồ Chí Minh</strong>, nhằm tái hiện một cách
          sinh động và tương tác các cơ sở hình thành nên hệ tư tưởng của Chủ
          tịch Hồ Chí Minh.
        </p>
        <p>
          Trò chơi bám sát <strong>Chương 1 Giáo trình Tư tưởng Hồ Chí Minh</strong>,
          phân chia thành 3 cơ sở theo đúng khung giáo trình: Cơ sở thực tiễn,
          Cơ sở lý luận (truyền thống dân tộc + tinh hoa Đông Tây + Mác-Lênin),
          và Nhân tố chủ quan Hồ Chí Minh.
        </p>
        <p className="text-xs text-ink-muted italic">
          Nếu phát hiện sai sót về nội dung học thuật, vui lòng đối chiếu lại
          với giáo trình chính thống của Bộ Giáo dục và Đào tạo.
        </p>
      </div>
    ),
  },
  {
    id: "design",
    icon: Users,
    title: "Về hệ Tấm gương (Reflection)",
    children: (
      <div className="space-y-3 text-sm text-ink/80">
        <p>
          Sau mỗi trạm học, trò chơi đặt cho bạn một câu hỏi{" "}
          <strong>không có đáp án đúng</strong> — không chấm điểm, không feedback,
          chỉ lưu lại lựa chọn. Mục đích là để kết thúc hành trình, bạn không
          chỉ nhớ Bác đã làm gì, mà tự đối diện với: <em>nếu là tôi, tôi đã
          chọn gì?</em>
        </p>
        <p>
          Ở màn kết, sáu lựa chọn của bạn được đặt cạnh sáu lựa chọn thật của
          Hồ Chí Minh trong những thời khắc lịch sử tương ứng. Đó là phần
          &ldquo;Tấm gương&rdquo; — không để bạn thấy mình giống hay khác Bác,
          mà để bạn <strong>thấy chính mình</strong> sau khi đi qua một hành
          trình.
        </p>
        <p className="text-xs text-ink-muted italic">
          Tư tưởng Hồ Chí Minh không phải là một bài học để thuộc. Đó là một
          chuỗi lựa chọn có hậu quả — điều mà mọi con người trưởng thành đều
          phải đối mặt.
        </p>
      </div>
    ),
  },
];

export default function CreditsPage() {
  return (
    <div className="min-h-screen bg-parchment-texture">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            href="/"
            onClick={() => audio.click()}
            className="inline-flex items-center gap-2 text-ink-muted hover:text-vn-red transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Quay lại trang chủ</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-vn-red font-semibold text-sm tracking-widest uppercase">
            Giới thiệu
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-ink mt-2">
            Credits & Nguồn tham khảo
          </h1>
          <p className="text-ink-muted mt-3">
            Thông tin về nội dung học thuật, công nghệ và nguồn tham khảo của
            dự án.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-8">
          {SECTIONS.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.section
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 * i }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-vn-red/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-vn-red" />
                  </div>
                  <h2 className="text-xl font-bold text-ink">
                    {section.title}
                  </h2>
                </div>
                <div className="pl-13 ml-13">{section.children}</div>
              </motion.section>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 pt-8 border-t border-ink/10 text-center space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
            Được xây dựng với
            <Heart className="w-4 h-4 text-vn-red fill-vn-red inline" />
            cho môn học Tư tưởng Hồ Chí Minh
          </div>
          <p className="text-xs text-ink-muted">
            © 2025 — HCM202 Creative Project
          </p>
          <div className="flex items-center justify-center gap-4 pt-2">
            <Link
              href="/"
              onClick={() => audio.click()}
              className="text-xs text-ink-muted hover:text-vn-red transition-colors"
            >
              Trang chủ
            </Link>
            <span className="text-ink/20">•</span>
            <Link
              href="/map"
              onClick={() => audio.click()}
              className="text-xs text-ink-muted hover:text-vn-red transition-colors"
            >
              Bản đồ
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
