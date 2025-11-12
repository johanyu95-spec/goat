"use client";

import { useState } from "react";

type StepContent = {
	concept?: string;
	keyword?: string;
	activity?: string;
};

type Tab = {
	id: string;
	label: string;
	emoji: string;
	content: StepContent;
	color: string;
};

type PrescriptionStepsProps = {
	challengeConcept?: string;
	challengeKeyword?: string;
	challengeActivity?: string;
	maintainConcept?: string;
	maintainKeyword?: string;
	maintainActivity?: string;
	reconcileConcept?: string;
	reconcileKeyword?: string;
	reconcileActivity?: string;
};

export function PrescriptionSteps({
	challengeConcept, challengeKeyword, challengeActivity,
	maintainConcept, maintainKeyword, maintainActivity,
	reconcileConcept, reconcileKeyword, reconcileActivity
}: PrescriptionStepsProps) {
	const tabs: Tab[] = [
		{
			id: "challenge",
			label: "도전",
			emoji: "🚀",
			color: "from-red-500 to-orange-500",
			content: {
				concept: challengeConcept,
				keyword: challengeKeyword,
				activity: challengeActivity,
			},
		},
		{
			id: "maintain",
			label: "유지",
			emoji: "⚖️",
			color: "from-blue-500 to-cyan-500",
			content: {
				concept: maintainConcept,
				keyword: maintainKeyword,
				activity: maintainActivity,
			},
		},
		{
			id: "reconcile",
			label: "화해",
			emoji: "🤝",
			color: "from-purple-500 to-pink-500",
			content: {
				concept: reconcileConcept,
				keyword: reconcileKeyword,
				activity: reconcileActivity,
			},
		},
	];

	const availableTabs = tabs.filter((tab) => 
		tab.content.concept || tab.content.keyword || tab.content.activity
	);

	if (availableTabs.length === 0) return null;

	const [activeTab, setActiveTab] = useState(availableTabs[0].id);
	const currentTab = availableTabs.find((tab) => tab.id === activeTab);

	return (
		<div className="space-y-6">
			{/* 탭 헤더 */}
			<div className="flex flex-wrap gap-3">
				{availableTabs.map((tab) => (
					<button
						key={tab.id}
						onClick={() => setActiveTab(tab.id)}
						className={`
							px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 active:scale-95
							${activeTab === tab.id 
								? `bg-gradient-to-r ${tab.color} text-white shadow-lg` 
								: "bg-gray-700/50 text-gray-300 hover:bg-gray-700"}
						`}
					>
						<span className="mr-2">{tab.emoji}</span>
						{tab.label}
					</button>
				))}
			</div>

			{/* 탭 내용 */}
			{currentTab && (
				<div className="space-y-5 animate-fadeIn">
					{currentTab.content.concept && (
						<div className="bg-gray-700/30 rounded-xl p-5 border border-gray-600">
							<h4 className="font-bold text-lg text-gray-200 mb-3 flex items-center gap-2">
								<span className="text-xl">📖</span>
								개념
							</h4>
							<p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
								{currentTab.content.concept}
							</p>
						</div>
					)}
					{currentTab.content.keyword && (
						<div className="bg-gray-700/30 rounded-xl p-5 border border-gray-600">
							<h4 className="font-bold text-lg text-gray-200 mb-3 flex items-center gap-2">
								<span className="text-xl">🔑</span>
								키워드
							</h4>
							<p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
								{currentTab.content.keyword}
							</p>
						</div>
					)}
					{currentTab.content.activity && (
						<div className="bg-gray-700/30 rounded-xl p-5 border border-gray-600">
							<h4 className="font-bold text-lg text-gray-200 mb-3 flex items-center gap-2">
								<span className="text-xl">🎯</span>
								활동
							</h4>
							<p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
								{currentTab.content.activity}
							</p>
						</div>
					)}
				</div>
			)}
		</div>
	);
}