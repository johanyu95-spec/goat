import React from "react";

const BootingOverlay = ({ scrollProgress }) => (
  <div
    className="fixed inset-0 bg-black flex items-center justify-center transition-opacity duration-500 z-[30]"
    style={{
      opacity: Math.min((scrollProgress - 0.9) * 10, 1),
    }}
  >
    <div className="text-white text-center px-6 font-mono">
      <div className="text-3xl font-bold mb-6 text-green-400 animate-pulse">
        CRT 시스템 부팅 중...
      </div>
      <div className="relative mx-auto w-20 h-20 mb-6">
        <div className="absolute inset-0 w-20 h-20 border-4 border-white/20 border-t-green-400 rounded-full animate-spin" />
        <div
          className="absolute inset-0 w-20 h-20 border-4 border-transparent border-r-blue-400 rounded-full animate-spin"
          style={{
            animationDirection: "reverse",
            animationDuration: "0.7s",
          }}
        />
      </div>
      <div className="text-lg text-gray-300 animate-pulse">
        INITIALIZING PSYCH TEST PROTOCOL...
      </div>
      <div className="text-sm text-green-400 mt-2">PLEASE WAIT...</div>
    </div>
  </div>
);

export default BootingOverlay;
