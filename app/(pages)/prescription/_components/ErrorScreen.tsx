"use client";

import React from "react";

export default function ErrorScreen({
  message = "오류가 발생했습니다",
  detail,
  onRetry,
}: {
  message?: string;
  detail?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6">
      {/* 에러 아이콘 */}
      <div className="mb-8">
        <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
          <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
        </div>
      </div>
      
      {/* 메시지 */}
      <div className="text-center space-y-4 max-w-md">
        <h2 className="text-2xl font-bold text-red-400">
          {message}
        </h2>
        {detail && (
          <p className="text-gray-400">
            {detail}
          </p>
        )}
      </div>
      
      {/* 버튼 그룹 */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        {onRetry && (
          <button 
            onClick={onRetry}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all transform hover:scale-105 active:scale-95"
          >
            다시 시도
          </button>
        )}
        <a 
          href="/intro"
          className="px-6 py-3 rounded-xl border-2 border-gray-600 text-gray-300 font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 active:scale-95"
        >
          처음으로 돌아가기
        </a>
      </div>
    </div>
  );
}