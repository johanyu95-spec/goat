"use client";

import { useScrollProgress } from "@/lib/scroll/useScrollProgress";
import { useRouteOnThreshold } from "@/lib/scroll/useRouteOnThreshold";
import { OfficeTheme } from "@/components/themes/theme-office";

export default function LandingRoot() {
	const progress = useScrollProgress();

	useRouteOnThreshold(progress, 0.9, "/intro");

	const scale = 1 + progress * 2;
	const opacity = Math.max(0, 1 - progress * 1.5);

	return (
		<OfficeTheme>
			<main className="min-h-[300vh] relative">
				<div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10" />
				
				<div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
					<div 
						className="transition-transform duration-100 ease-out"
						style={{ 
							transform: `scale(${scale})`,
							opacity: opacity
						}}
					>
						<h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-center px-4 mb-6">
							당신의 여행 성향은?
						</h1>
						<p className="text-xl sm:text-2xl md:text-3xl text-gray-600 text-center px-4">
							GOAT Travel Personality Test
						</p>
					</div>

					<div 
						className="absolute bottom-20 left-1/2 transform -translate-x-1/2"
						style={{ opacity: 1 - progress * 3 }}
					>
						<div className="flex flex-col items-center gap-4 animate-bounce">
							<p className="text-lg sm:text-xl text-gray-600 text-center px-4">
								스크롤하여 테스트 시작
							</p>
							<svg 
								className="w-6 h-6 text-gray-600" 
								fill="none" 
								strokeLinecap="round" 
								strokeLinejoin="round" 
								strokeWidth="2" 
								viewBox="0 0 24 24" 
								stroke="currentColor"
							>
								<path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
							</svg>
						</div>
					</div>
				</div>
			</main>
		</OfficeTheme>
	);
}