type PrescriptionOverviewProps = {
	dear?: string;
	letter?: string;
	concept?: string;
	movie?: string;
};

export function PrescriptionOverview({ dear, letter, concept, movie }: PrescriptionOverviewProps) {
	const items = [
		{ title: "Dear", content: dear, icon: "💌" },
		{ title: "Letter", content: letter, icon: "✉️" },
		{ title: "Concept", content: concept, icon: "💡" },
		{ title: "추천 영화", content: movie, icon: "🎬" }
	].filter(item => item.content);

	if (items.length === 0) return null;

	return (
		<div className="space-y-6">
			{items.map((item, index) => (
				<div key={index} className="group">
					<div className="flex items-center gap-3 mb-3">
						<span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
						<h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
							{item.title}
						</h3>
					</div>
					<div className="pl-11">
						<p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
							{item.content}
						</p>
					</div>
				</div>
			))}
		</div>
	);
}