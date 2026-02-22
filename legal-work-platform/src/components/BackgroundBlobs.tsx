"use client";

import { motion } from "framer-motion";

export function BackgroundBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top right blob - behind Billing card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-[-10%] right-[-5%] w-[450px] h-[250px] rounded-full bg-[#E8F0FE]/80 blur-3xl"
      />
      
      {/* Middle right blob - behind John Doe card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="absolute top-[30%] right-[5%] w-[350px] h-[180px] rounded-full bg-[#E8F0FE]/70 blur-3xl"
      />
      
      {/* Bottom right blob - behind Documents card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="absolute bottom-[10%] right-[-10%] w-[300px] h-[150px] rounded-full bg-[#E8F0FE]/60 blur-3xl"
      />

      {/* Left side blob - subtle background */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
        className="absolute top-[40%] -left-[10%] w-[300px] h-[150px] rounded-full bg-[#E8F0FE]/50 blur-3xl"
      />
    </div>
  );
}
