import React from "react";

const PsychTestScreen = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center font-mono text-green-400">
      <div className="w-full max-w-2xl border-4 border-gray-700 rounded-lg shadow-lg bg-black p-8 space-y-6">
        {/* 헤더 */}
        <div className="text-xs opacity-70 border-b border-green-700 pb-2">
          <p>PSYCHOLOGICAL ASSESSMENT SYSTEM V2.1</p>
          <p>COPYRIGHT (C) 1985 PSYCHTECH CORP.</p>
        </div>

        {/* 메인 상태 */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl text-yellow-400 animate-pulse">
            [SYSTEM CONNECTED]
          </h1>
          <p className="text-lg">CRT TERMINAL SUCCESSFULLY INITIALIZED</p>
        </div>

        {/* 정보 박스 */}
        <div className="bg-green-900 border border-green-400 p-6 rounded text-sm space-y-1">
          <p>STATUS: READY FOR ASSESSMENT</p>
          <p>PROTOCOL: PSYCHOLOGICAL ANALYSIS</p>
          <p>MODE: INTERACTIVE TESTING</p>
          <p>TERMINAL: CRT-2000 SERIES</p>
        </div>

        {/* 버튼 */}
        <div className="text-center">
          <button
            onClick={onBack}
            className="px-6 py-3 border border-red-400 text-red-400 rounded hover:bg-red-900 transition"
          >
            [ESC] EXIT SYSTEM
          </button>
        </div>

        {/* 하단 상태 */}
        <div className="text-xs opacity-60 border-t border-green-700 pt-4 flex justify-between">
          <span>STATUS: CONNECTED</span>
          <span>USER: ANONYMOUS</span>
          <span>TIME: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export default PsychTestScreen;
