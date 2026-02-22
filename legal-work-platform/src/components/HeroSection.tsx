"use client";

import { motion } from "framer-motion";
import { Receipt, Gavel, ListChecks, FileText } from "lucide-react";
import { FloatingCard } from "./FloatingCard";
import { PortalNotificationCard } from "./PortalNotificationCard";
import { BackgroundBlobs } from "./BackgroundBlobs";

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      <BackgroundBlobs />
      
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 pt-16 pb-16 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[80vh]">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.1] tracking-tight text-[#6B7280] dark:text-slate-400">
              A single platform to{" "}
              <span className="text-[#797DA7] dark:text-[#9CA3AF] font-semibold">manage</span>{" "}
              <span className="text-[#4B5563] dark:text-slate-300">every part of your</span>{" "}
              <span className="text-[#797DA7] dark:text-[#9CA3AF] font-semibold">
                legal work
              </span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="text-lg text-[#4B5563] dark:text-slate-400 leading-relaxed max-w-lg"
            >
              Track matters, coordinate schedules, manage clients, centralize
              documents, and handle communication - all in one system.
            </motion.p>
          </motion.div>

          {/* Right Side - Floating Cards */}
          <div className="relative h-[480px] lg:h-[560px] w-full max-w-xl hidden md:block">
            {/* Light blue decorative capsules */}
            <div className="absolute top-[0%] right-[-15%] w-[280px] h-[70px] rounded-full bg-[#E3EAF8] rotate-[8deg]" />
            <div className="absolute top-[15%] right-[-20%] w-[240px] h-[60px] rounded-full bg-[#E3EAF8] rotate-[12deg]" />
            <div className="absolute top-[55%] right-[-10%] w-[200px] h-[50px] rounded-full bg-[#E3EAF8] rotate-[5deg]" />
            <div className="absolute bottom-[15%] right-[-18%] w-[220px] h-[55px] rounded-full bg-[#E3EAF8] rotate-[10deg]" />
            
            {/* Left side capsules */}
            <div className="absolute top-[20%] left-[-15%] w-[180px] h-[45px] rounded-full bg-[#E3EAF8] rotate-[-5deg]" />
            <div className="absolute bottom-[30%] left-[-20%] w-[200px] h-[50px] rounded-full bg-[#E3EAF8] rotate-[-8deg]" />

            {/* Billing Card - Top right area, tilted right */}
            <div className="absolute top-[8%] right-[5%]">
              <FloatingCard
                color="billing"
                rotation={8}
                icon={Receipt}
                label="Billing"
                delay={0.2}
              />
            </div>

            {/* Matters Card - Upper left area, tilted right */}
            <div className="absolute top-[28%] left-[5%]">
              <FloatingCard
                color="matters"
                rotation={5}
                icon={Gavel}
                label="Matters"
                delay={0.4}
              />
            </div>

            {/* John Doe Portal Card - Center area, slightly tilted right */}
            <div className="absolute top-[40%] right-[5%]">
              <PortalNotificationCard
                name="John Doe"
                portalName="Portal"
                message="Hey! Could you please review a document for me?"
                caseReference="MAT-2233"
                timeAgo="2 h ago"
                rotation={3}
                delay={0.5}
              />
            </div>

            {/* Tasks Card - Lower area, tilted right */}
            <div className="absolute bottom-[25%] left-[8%]">
              <FloatingCard
                color="tasks"
                rotation={6}
                icon={ListChecks}
                label="Tasks"
                delay={0.6}
              />
            </div>

            {/* Documents Card - Bottom right area, tilted right */}
            <div className="absolute bottom-[8%] right-[3%]">
              <FloatingCard
                color="documents"
                rotation={4}
                icon={FileText}
                label="Documents"
                delay={0.7}
              />
            </div>
          </div>

          {/* Mobile - Simplified Cards Grid */}
          <div className="md:hidden grid grid-cols-2 gap-4">
            <FloatingCard
              color="billing"
              rotation={0}
              icon={Receipt}
              label="Billing"
              delay={0.2}
              className="w-full justify-center"
            />
            <FloatingCard
              color="matters"
              rotation={0}
              icon={Gavel}
              label="Matters"
              delay={0.3}
              className="w-full justify-center"
            />
            <FloatingCard
              color="tasks"
              rotation={0}
              icon={ListChecks}
              label="Tasks"
              delay={0.4}
              className="w-full justify-center"
            />
            <FloatingCard
              color="documents"
              rotation={0}
              icon={FileText}
              label="Documents"
              delay={0.5}
              className="w-full justify-center"
            />
            <div className="col-span-2">
              <PortalNotificationCard
                name="John Doe"
                portalName="Portal"
                message="Hey! Could you please review a document for me?"
                caseReference="MAT-2233"
                timeAgo="2 h ago"
                rotation={0}
                delay={0.6}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
