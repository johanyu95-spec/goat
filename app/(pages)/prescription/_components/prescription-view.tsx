"use client";

import { useEffect, useState } from "react";
import { Prescription } from "@/lib/prescriptions";
import { PrescriptionTitle } from "./prescription-title";
import { PrescriptionOverview } from "./prescription-overview";
import { PrescriptionSteps } from "./prescription-steps";
import { PrescriptionComment } from "./prescription-comment";
import LoadingScreen from "./LoadingScreen";
import ErrorScreen from "./ErrorScreen";
import ResetSessionButton from "@/components/reset-session-button";
import { MatrixTheme } from "@/components/themes/theme-matrix";

type SessionResult = {
	id: number;
	code: string;
	nickname: string;
};

export function PrescriptionView({ initialResult }: { initialResult?: SessionResult }) {
	const [resultInfo, setResultInfo] = useState<SessionResult | null>(initialResult ?? null);
	const [prescription, setPrescription] = useState<Prescription | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [isSubmittingComment, setIsSubmittingComment] = useState(false);

	useEffect(() => {
		try {
			const allowed = sessionStorage.getItem("pesma_can_view_prescription") === "1";
			if (!allowed) {
				window.location.href = "/intro";
			}
		} catch {}
	}, []);

	const handleReset = () => {
		try {
			document.cookie = "pesma_result_id=; Path=/; Max-Age=0; SameSite=Lax";
		} catch {}
		window.location.href = "/intro";
	};

	useEffect(() => {
		if (initialResult) {
			setResultInfo(initialResult);
			setLoading(true);
			void fetchPrescription(initialResult.code);
			return;
		}

		let startedFetch = false;
		try {
			const raw = sessionStorage.getItem("pesma_test_result");
			if (raw) {
				const parsed = JSON.parse(raw) as SessionResult;
				if (parsed && parsed.code && parsed.nickname) {
					setResultInfo(parsed);
					setLoading(true);
					startedFetch = true;
					void fetchPrescription(parsed.code);
					return;
				}
			}
			setError("테스트 결과를 찾을 수 없습니다.");
		} catch {
			setError("테스트 결과를 찾을 수 없습니다.");
		} finally {
			if (!startedFetch) {
				setLoading(false);
			}
		}
	}, [initialResult]);

	const fetchPrescription = async (code: string) => {
		try {
			const response = await fetch(`/api/prescription?code=${code}`);
			if (!response.ok) {
				throw new Error("처방전을 불러오는데 실패했습니다.");
			}
			const data = await response.json();
			setPrescription(data);
		} catch (err) {
			setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.");
		} finally {
			setLoading(false);
		}
	};

	const handleCommentSubmit = async (comment: string) => {
		if (!resultInfo) return;
		setIsSubmittingComment(true);
		try {
			const hasCookie = typeof document !== "undefined" && document.cookie.split("; ").some((c) => c.startsWith("pesma_result_id="));
			let response: Response;
			if (hasCookie) {
				response = await fetch("/api/prescription", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ comment }),
				});
			} else {
				response = await fetch("/api/comment", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ resultId: resultInfo.id, comment }),
				});
			}
			if (!response.ok) {
				throw new Error("소감 저장에 실패했습니다.");
			}
			try {
				sessionStorage.removeItem("pesma_can_view_prescription");
			} catch {}
			window.location.href = "/train";
		} catch (err) {
			alert(err instanceof Error ? err.message : "소감 저장 중 오류가 발생했습니다.");
		} finally {
			setIsSubmittingComment(false);
		}
	};

	if (loading) {
		return <LoadingScreen message="당신만의 처방전을 준비하고 있습니다..." />;
	}

	if (error) {
		return (
			<ErrorScreen 
				message={error}
				detail="홈에서 테스트를 다시 시작해주세요."
				onRetry={() => window.location.reload()}
			/>
		);
	}

	if (!resultInfo || !prescription) {
		return <LoadingScreen message="결과를 불러오는 중..." />;
	}

	return (
		<MatrixTheme>
			<div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-4xl space-y-6">
					{/* 헤더 - 리셋 버튼 */}
					<div className="flex justify-end">
						<ResetSessionButton onReset={handleReset} />
					</div>

					{/* 타이틀 & 개요 카드 */}
					<div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700 space-y-6">
						{prescription.name && (
							<PrescriptionTitle nickname={resultInfo.nickname} name={prescription.name} />
						)}
						<div className="h-px bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
						<PrescriptionOverview 
							dear={prescription.dear} 
							letter={prescription.letter} 
							concept={prescription.concept} 
							movie={prescription.movie} 
						/>
					</div>

					{/* 단계별 처방 카드 */}
					<div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700">
						<h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-6">
							여행 처방 단계
						</h2>
						<PrescriptionSteps
							challengeConcept={prescription.challengeConcept}
							challengeKeyword={prescription.challengeKeyword}
							challengeActivity={prescription.challengeActivity}
							maintainConcept={prescription.maintainConcept}
							maintainKeyword={prescription.maintainKeyword}
							maintainActivity={prescription.maintainActivity}
							reconcileConcept={prescription.reconcileConcept}
							reconcileKeyword={prescription.reconcileKeyword}
							reconcileActivity={prescription.reconcileActivity}
						/>
					</div>

					{/* 소감 작성 카드 */}
					<div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700">
						<PrescriptionComment onSubmit={handleCommentSubmit} isSubmitting={isSubmittingComment} />
					</div>

					{/* 하단 버튼 */}
					<div className="flex justify-center gap-4">
						<a 
							href="/" 
							className="px-8 py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 font-semibold transition-all transform hover:scale-105 active:scale-95"
						>
							홈으로 돌아가기
						</a>
					</div>
				</div>
			</div>
		</MatrixTheme>
	);
}