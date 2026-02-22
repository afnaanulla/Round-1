"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PortalNotificationCardProps {
  name: string;
  portalName: string;
  message: string;
  caseReference: string;
  timeAgo: string;
  avatarUrl?: string;
  rotation?: number;
  className?: string;
  delay?: number;
}

export function PortalNotificationCard({
  name,
  portalName,
  message,
  caseReference,
  timeAgo,
  avatarUrl,
  rotation = 0,
  className = "",
  delay = 0,
}: PortalNotificationCardProps) {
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
        scale: 1.03,
        transition: { duration: 0.2 },
      }}
      className={`
        inline-flex items-center gap-4 px-5 py-4 rounded-full
        bg-[#B8C5F5] dark:bg-indigo-400
        shadow-lg shadow-indigo-500/20
        min-w-[340px]
        ${className}
      `}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <motion.div
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.8,
        }}
        className="flex items-center gap-4 w-full"
      >
        {/* Avatar */}
        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-indigo-600 flex-shrink-0 border-2 border-white/30">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-indigo-600 text-white font-semibold text-lg">
              {name.charAt(0)}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-0.5 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-slate-900 dark:text-slate-900 font-semibold text-sm">
              {name}
            </span>
            <span className="text-slate-600 dark:text-slate-700 text-sm">
              - {portalName}
            </span>
          </div>
          <p className="text-slate-700 dark:text-slate-800 text-xs truncate">
            {message}
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-600">
            <span className="font-medium">{caseReference}</span>
            <span>-</span>
            <span>{timeAgo}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
