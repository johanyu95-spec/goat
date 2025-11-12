"use client";
import React, { useEffect, useState } from "react";

export default function MatrixRainBackground() {
  const [matrixRain, setMatrixRain] = useState<string[]>([]);
  useEffect(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    const interval = setInterval(() => {
      const rain = Array.from(
        { length: 50 },
        () => chars[Math.floor(Math.random() * chars.length)]
      );
      setMatrixRain(rain);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="matrix-rain">
      {matrixRain.map((char, i) => (
        <span
          key={i}
          className="rain-char"
          style={{ left: `${i * 2}%`, animationDelay: `${i * 0.1}s` }}
        >
          {char}
        </span>
      ))}
    </div>
  );
}
