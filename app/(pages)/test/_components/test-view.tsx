"use client";

import { useState, useEffect } from "react";
import { PesmaQuestion } from "@/lib/types";
import { useTestLogic } from "../_hooks/use-test-logic";
import { ProgressBar } from "./progress-bar";
import { QuestionDisplay } from "./question-display";
import { AnswerOptions } from "./answer-options";
import { NavigationButtons } from "./navigation-buttons";
import ResetSessionButton from "@/components/reset-session-button";
import StageHeader from "./StageHeader";
import { MatrixTheme } from "@/components/themes/theme-matrix";

type TestViewProps = {
	questions: PesmaQuestion[];
};

export function TestView({ questions }: TestViewProps) {
	const [nickname, setNickname] = useState("");

	useEffect(() => {
		const savedNickname = sessionStorage.getItem("pesma_test_nickname");
		if (!savedNickname) {
			window.location.href = "/intro";
			return;
		}
		setNickname(savedNickname);
	}, []);

	const {
		currentQuestion,
		currentAnswer,
		currentIndex,
		totalQuestions,
		handleAnswerChange,
		handlePrev,
		handleNext,
		handleComplete,
		canGoPrev,
		canGoNext,
		isLastQuestion,
		isAnswered,
		isSubmitting
	} = useTestLogic(questions, nickname);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key !== "Enter") return;
			if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
			if (!isAnswered || isSubmitting) return;
			e.preventDefault();
			if (isLastQuestion) {
				void handleComplete();
			} else if (canGoNext) {
				void handleNext();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isAnswered, isSubmitting, isLastQuestion, canGoNext, handleNext, handleComplete]);

	if (!nickname) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-black text-white">
				로딩 중...
			</div>
		);
	}

	return (
		<MatrixTheme>
			<div className="min-h-screen flex flex-col">
				{/* Stage Header */}
				<StageHeader currentIndex={currentIndex} total={totalQuestions} />
				
				<div className="flex-1 mx-auto max-w-2xl w-full space-y-6 sm:space-y-8 p-4 sm:p-6 flex flex-col justify-center">
					{/* 상단 유틸 영역 */}
					<div className="flex justify-end">
						<ResetSessionButton onReset={() => window.location.reload()} />
					</div>

					{/* 프로그레스바 */}
					<ProgressBar current={currentIndex + 1} total={totalQuestions} />

					{/* 질문 표시 */}
					<QuestionDisplay questionText={currentQuestion.text} />

					{/* 답변 옵션 (라디오 버튼) */}
					<AnswerOptions value={currentAnswer} onChange={handleAnswerChange} />

					{/* 네비게이션 버튼 */}
					<NavigationButtons
						onPrev={handlePrev}
						onNext={handleNext}
						onComplete={handleComplete}
						canGoPrev={canGoPrev}
						canGoNext={canGoNext}
						isLastQuestion={isLastQuestion}
						isAnswered={isAnswered}
						isSubmitting={isSubmitting}
					/>
				</div>
			</div>
		</MatrixTheme>
	);
}