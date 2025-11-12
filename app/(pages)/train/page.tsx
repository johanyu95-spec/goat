"use client";

import { useEffect } from "react";
import { TrainTheme } from "@/components/themes/theme-train";

export default function TrainPage() {
	useEffect(() => {
		try {
			sessionStorage.removeItem("pesma_can_view_prescription");
		} catch {}
		try {
			document.cookie = "pesma_result_id=; Path=/; Max-Age=0; SameSite=Lax";
		} catch {}
	}, []);

	return (
		<TrainTheme>
			<main className="min-h-screen flex items-center justify-center p-6">
				<div className="max-w-2xl w-full">
					{/* 카드 컨테이너 */}
					<div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 sm:p-12 border-2 border-orange-200">
						{/* 아이콘 */}
						<div className="text-center mb-8">
							<div className="inline-block text-6xl sm:text-7xl mb-4 animate-bounce">
								🚂
							</div>
							<h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-4">
								여정이 완료되었습니다!
							</h1>
							<p className="text-lg text-gray-600">
								소중한 소감을 남겨주셔서 감사합니다
							</p>
						</div>

						{/* 구분선 */}
						<div className="h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent my-8"></div>

						{/* 메시지 */}
						<div className="text-center mb-8 space-y-3">
							<p className="text-gray-700 text-base sm:text-lg">
								💡 당신의 피드백이 더 나은 여행 경험을 만듭니다
							</p>
							<p className="text-gray-500 text-sm">
								다른 분들도 멋진 여행 처방을 받아보실 수 있도록 공유해주세요!
							</p>
						</div>

						{/* 버튼 그룹 */}
						<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
							<a 
								href="/" 
								className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 font-semibold text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all transform hover:scale-105 active:scale-95"
							>
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
								</svg>
								홈으로 가기
							</a>
							<a 
								href="/intro" 
								className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border-2 border-orange-400 bg-white px-8 py-4 font-semibold text-orange-600 hover:bg-orange-50 transition-all transform hover:scale-105 active:scale-95"
							>
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
								</svg>
								테스트 다시 시작
							</a>
						</div>
					</div>
				</div>
			</main>
		</TrainTheme>
	);
}