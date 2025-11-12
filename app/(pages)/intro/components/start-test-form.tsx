"use client";

import { NicknameInput } from "./nickname-input";
import { useStartForm } from "../(pages)/start/main/_hooks/use-start-form";

export function StartTestForm() {
  const { nickname, setNickname, handleStart, canSubmit } = useStartForm();

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          GOAT
        </h1>
        <p className="text-xl text-gray-300 mb-2">여행 성향 테스트</p>
        <p className="text-sm text-gray-400">
          당신만의 여행 스타일을 찾아보세요
        </p>
      </div>

      <form onSubmit={handleStart} className="flex flex-col items-center gap-8">
        <div className="w-full space-y-6">
          <NicknameInput value={nickname} onChange={setNickname} />

          <div className="text-center text-sm text-gray-400 space-y-2">
            <p>✓ 약 5-10분 소요</p>
            <p>✓ 솔직하게 답변해주세요</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-xl bg-gradient-to-r from-green-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:shadow-lg hover:shadow-green-500/50 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105 active:scale-95"
        >
          테스트 시작하기
        </button>
      </form>
    </div>
  );
}
