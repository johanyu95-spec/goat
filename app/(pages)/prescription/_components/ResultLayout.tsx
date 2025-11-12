"use client";
import React from "react";
import MatrixRainBackground from "./MatrixRainBackground";

export default function ResultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="matrix-container crt-flicker">
      <MatrixRainBackground />
      <div className="crt-screen">
        <div className="crt-content">{children}</div>
      </div>
    </div>
  );
}
