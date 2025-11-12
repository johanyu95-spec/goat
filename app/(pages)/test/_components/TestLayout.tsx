"use client";
import React from "react";
import MatrixRain from "@/app/components/MatrixRain";
import StageHeader from "@/app/test/component/StageHeader";

export default function TestLayout({
  children,
  currentStage,
  currentIndex,
  total,
  steps,
}: any) {
  return (
    <main className="min-h-screen w-full overflow-y-auto bg-black font-mono crt-screen crt-flicker">
      <MatrixRain />
      <div className="crt-overlay" />
      <div className="scanlines" />
      <div className="crt-flicker-effect" />

      <div className="absolute top-0 w-full z-20 p-3 backdrop-blur-sm">
        <StageHeader {...{ currentStage, currentIndex, total, steps }} />
      </div>

      {children}
    </main>
  );
}
