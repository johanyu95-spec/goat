"use client";

import { useState } from "react";

type PrescriptionCommentProps = {
	onSubmit: (comment: string) => void;
	isSubmitting?: boolean;
};

export function PrescriptionComment({ onSubmit, isSubmitting = false }: PrescriptionCommentProps) {
	const [comment, setComment] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (comment.trim()) {
			onSubmit(comment.trim());
		}
	};

	return (
		<div className="space-y-6">
			<div className="text-center space-y-2">
				<h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center gap-3">
					<span className="text-3xl">💭</span>
					Feedback
				</h3>
				<p className="text-sm text-gray-400">
					여행 처방이 도움이 되셨나요? 다양한 의견을 남겨주시면 큰 도움이 됩니다. 감사합니다!
				</p>
			</div>
			
			<form onSubmit={handleSubmit} className="space-y-5">
				<div className="relative">
					<textarea
						value={comment}
						onChange={(e) => setComment(e.target.value)}
						placeholder="테스트를 마친 소감을 자유롭게 남겨주세요...

예:
- 처방이 정확했어요
- 새로운 여행 아이디어를 얻었어요
- 저의 성향을 더 잘 이해하게 되었어요"
						className="w-full min-h-[180px] p-5 border-2 border-gray-600 rounded-xl resize-none bg-gray-800/50 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
						disabled={isSubmitting}
					/>
					<div className="absolute bottom-3 right-3 text-xs text-gray-500">
						{comment.length} / 500
					</div>
				</div>
				
				<div className="flex flex-col sm:flex-row justify-between items-center gap-4">
					<p className="text-sm text-gray-400 flex items-center gap-2">
						<span>💡</span>
						솔직한 피드백이 서비스 개선에 큰 도움이 됩니다
					</p>
					<button 
						type="submit" 
						disabled={!comment.trim() || isSubmitting}
						className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/50 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:shadow-none transition-all transform hover:scale-105 active:scale-95"
					>
						{isSubmitting ? (
							<span className="flex items-center justify-center gap-2">
								<svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
									<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
									<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
								</svg>
								저장 중...
							</span>
						) : (
							<span className="flex items-center gap-2">
								<span>✓</span>
								소감 저장하고 완료
							</span>
						)}
					</button>
				</div>
			</form>
		</div>
	);
}