"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

export type CardColor = "billing" | "matters" | "tasks" | "documents";

interface FloatingCardProps {
  color: CardColor;
  rotation: number;
  icon: LucideIcon;
  label: string;
  className?: string;
  delay?: number;
}

const colorStyles: Record<CardColor, string> = {
  billing: "bg-[#4169E1] text-white",
  matters: "bg-[#E8913A] text-white",
  tasks: "bg-[#2D2D3A] text-[#E8913A]",
  documents: "bg-[#2D2D3A] text-[#E8913A]",
};

export function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
  className = "",
  delay = 0,
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      className={`
        inline-flex items-center gap-3 px-10 py-5 rounded-full
        shadow-xl shadow-black/15
        min-w-[200px]
        ${colorStyles[color]}
        ${className}
      `}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <motion.div
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.8,
        }}
        className="flex items-center gap-3"
      >
        <Icon className="w-5 h-5" strokeWidth={2} />
        <span className="text-base font-semibold tracking-tight">{label}</span>
      </motion.div>
    </motion.div>
  );
}
