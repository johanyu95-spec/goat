type ProgressBarProps = {
	current: number;
	total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
	const percentage = (current / total) * 100;

	return (
		<div className="w-full space-y-3">
			<div className="flex justify-between items-center text-sm sm:text-base">
				<span className="text-gray-300 font-medium">
					질문 {current} / {total}
				</span>
				<span className="text-green-400 font-bold">
					{Math.round(percentage)}%
				</span>
			</div>
			<div className="h-3 sm:h-4 w-full overflow-hidden rounded-full bg-gray-800 border border-gray-700 shadow-inner">
				<div 
					className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500 ease-out shadow-lg shadow-green-500/50" 
					style={{ width: `${percentage}%` }} 
				>
					<div className="h-full w-full bg-gradient-to-r from-transparent to-white/20"></div>
				</div>
			</div>
		</div>
	);
}