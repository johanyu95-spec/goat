"use client";
import React from "react";
import QuestionCard from "@/app/test/component/QuestionCard";

interface QuestionSectionProps {
  question: any;
  value?: number;
  onChange: (v: number) => void;
  currentIndex: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

export default function QuestionSection({
  question,
  value,
  onChange,
  currentIndex,
  total,
  onNext,
  onPrev,
}: QuestionSectionProps) {
  return (
    <>
      {/* 질문 카드 */}
      {question && (
        <div className="absolute inset-0 flex items-center justify-center px-4 z-10">
          <QuestionCard question={question} value={value} onChange={onChange} />
        </div>
      )}

      {/* 하단 버튼 */}
      <div className="absolute bottom-4 left-0 w-full px-5 z-10">
        <div className="flex justify-between gap-4">
          <button disabled={currentIndex === 0} onClick={onPrev}>
            이전
          </button>
          <button
            disabled={value === undefined || value === null}
            onClick={onNext}
          >
            {currentIndex === total - 1 ? "완료" : "다음"}
          </button>
        </div>
      </div>
    </>
  );
}
