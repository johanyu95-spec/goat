"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MatrixBackground from "@/components/themes/MatrixRain";
import AsciiLogo from "./components/AsciiLogo";
import BootLogOverlay from "./components/BootLogOverlay";
import InfoLines from "./components/InfoLines";
import SystemInfoPanel from "./components/SystemInfoPanel";
import InputPanel from "./components/InputPanel";
import { useSystemInfo } from "./components/useSystemInfo";

export default function IntroPage() {
	const router = useRouter();
	const [showBoot, setShowBoot] = useState(true);
	const [nickname, setNickname] = useState("");
	const systemInfo = useSystemInfo();

	const handleStart = () => {
		const v = nickname.trim();
		if (!v) {
			alert("닉네임을 입력해주세요.");
			return;
		}
		try {
			sessionStorage.setItem("pesma_test_nickname", v);
		} catch {}
		router.push("/test");
	};

	return (
		<div className="relative min-h-screen overflow-hidden bg-black">
			{/* Matrix Rain 배경 */}
			<MatrixBackground />

			{/* 부트 로그 오버레이 */}
			{showBoot && <BootLogOverlay onDone={() => setShowBoot(false)} />}

			{/* 메인 컨텐츠 */}
			<div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
				<div className="w-full max-w-3xl space-y-8">
					{/* ASCII 로고 */}
					<div className="text-center">
						<div className="inline-block font-mono text-green-400 text-[0.5rem] sm:text-xs md:text-sm leading-tight opacity-90 hover:opacity-100 transition-opacity">
							<AsciiLogo />
						</div>
					</div>

					{/* Info Lines */}
					<div className="space-y-2">
						<InfoLines />
					</div>

					{/* 메인 카드 */}
					<div className="bg-black/80 backdrop-blur-sm rounded-lg border-2 border-green-500/30 p-6 sm:p-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
						{/* 타이틀 섹션 */}
						<div className="text-center mb-8">
							<h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-green-400 font-mono">
								GOAT TERMINAL
							</h1>
							<p className="text-lg sm:text-xl text-green-300/80 mb-2 font-mono">
								&gt; 여행 성향 분석 시스템
							</p>
							<p className="text-sm text-green-400/60 font-mono">
								[ Reality Interface v0.01.1 ]
							</p>
						</div>

						{/* 구분선 */}
						<div className="h-px bg-gradient-to-r from-transparent via-green-500 to-transparent mb-8"></div>

						{/* System Info Panel */}
						<div className="mb-8">
							<SystemInfoPanel info={systemInfo} />
						</div>

						{/* Input Panel */}
						<InputPanel
							nickname={nickname}
							setNickname={setNickname}
							onStart={handleStart}
						/>

						{/* 안내 정보 */}
						<div className="mt-8 space-y-3 border-t border-green-500/20 pt-6">
							<div className="text-green-400/80 text-sm font-mono space-y-2">
								<div className="flex items-start gap-3">
									<span className="text-green-500">&gt;</span>
									<div>
										<p className="font-semibold">DURATION: 5-10 MIN</p>
										<p className="text-green-400/60 text-xs">모든 질문에 솔직하게 답변하세요</p>
									</div>
								</div>
								<div className="flex items-start gap-3">
									<span className="text-green-500">&gt;</span>
									<div>
										<p className="font-semibold">NO WRONG ANSWERS</p>
										<p className="text-green-400/60 text-xs">직관적으로 선택하세요</p>
									</div>
								</div>
								<div className="flex items-start gap-3">
									<span className="text-green-500">&gt;</span>
									<div>
										<p className="font-semibold">PERSONALIZED RESULT</p>
										<p className="text-green-400/60 text-xs">당신만을 위한 여행 처방전</p>
									</div>
								</div>
							</div>
						</div>

						{/* 하단 힌트 */}
						<div className="mt-6 text-center">
							<p className="text-xs text-green-500/40 font-mono animate-pulse">
								[ PRESS ENTER TO SKIP BOOT SEQUENCE ]
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}