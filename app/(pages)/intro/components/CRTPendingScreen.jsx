import React from "react";

const CRTPendingScreen = ({ scrollProgress }) => {
  return (
    <div className="h-[400vh] bg-black relative font-mono text-green-400">
      {/* 스캔라인 효과 */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(transparent_50%,rgba(0,255,0,0.15)_50%,transparent_51%)] bg-[length:100%_4px]" />

      {/* 본문 */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center">
          {/* 타이틀 */}
          <h2 className="text-3xl mb-8 text-green-400 drop-shadow-[0_0_8px_#00ff00]">
            CRT TERMINAL CONNECTING...
          </h2>

          {/* 진행바 */}
          <div className="w-full max-w-md mx-auto bg-green-900/30 rounded-full h-2 border border-green-500 shadow-lg">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300 drop-shadow-[0_0_10px_#00ff00]"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* 안내 텍스트 */}
          <p className="mt-6 text-green-400 text-sm tracking-wide animate-pulse">
            CONNECTING TO PSYCHOLOGICAL ASSESSMENT SYSTEM...
          </p>
          <p className="mt-2 text-yellow-400 text-xs animate-pulse">
            LOADING 80s RETRO INTERFACE...
          </p>

          {/* 커서 효과 */}
          <p className="mt-6 text-green-300 text-lg">
            READY
            <span className="animate-ping ml-1">_</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CRTPendingScreen;
