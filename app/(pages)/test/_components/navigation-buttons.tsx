type NavigationButtonsProps = {
	onPrev: () => void;
	onNext: () => void;
	onComplete: () => void;
	canGoPrev: boolean;
	canGoNext: boolean;
	isLastQuestion: boolean;
	isAnswered: boolean;
	isSubmitting?: boolean;
};

export function NavigationButtons({
	onPrev,
	onNext,
	onComplete,
	canGoPrev,
	canGoNext,
	isLastQuestion,
	isAnswered,
	isSubmitting = false
}: NavigationButtonsProps) {
	const nextDisabled = !canGoNext || !isAnswered;

	return (
		<div className="flex flex-col gap-3 w-full">
			<div className="flex gap-3">
				<button
					onClick={onPrev}
					disabled={!canGoPrev}
					className="rounded-xl border-2 border-gray-600 bg-gray-800/50 backdrop-blur-sm px-6 py-3 font-semibold text-white transition-all hover:bg-gray-700 hover:border-gray-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-gray-800/50 transform active:scale-95"
				>
					← 이전
				</button>

				{!isLastQuestion ? (
					<button
						onClick={onNext}
						disabled={nextDisabled}
						className="flex-1 rounded-xl bg-gradient-to-r from-green-500 to-blue-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-green-500/50 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105 active:scale-95"
					>
						{nextDisabled ? "응답을 선택해주세요" : "다음 →"}
					</button>
				) : (
					<button
						onClick={onComplete}
						disabled={!isAnswered || isSubmitting}
						className="flex-1 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-purple-500/50 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105 active:scale-95"
						aria-busy={isSubmitting}
					>
						{isSubmitting ? (
							<span className="flex items-center justify-center gap-2">
								<svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
									<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
									<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
								</svg>
								제출 중...
							</span>
						) : (
							"제출하기 ✓"
						)}
					</button>
				)}
			</div>
			
			{isAnswered && !isSubmitting && (
				<p className="text-center text-sm text-gray-400">
					💡 Enter 키를 눌러 {isLastQuestion ? "제출" : "다음 질문으로 이동"}할 수 있습니다
				</p>
			)}
		</div>
	);
}