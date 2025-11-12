type QuestionDisplayProps = {
	questionText: string;
};

export function QuestionDisplay({ questionText }: QuestionDisplayProps) {
	return (
		<div className="pb-4 sm:pb-6">
			<div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700 shadow-2xl">
				<h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-relaxed text-center text-white min-h-[3rem] sm:min-h-[4rem] md:min-h-[5rem] flex items-center justify-center">
					{questionText}
				</h2>
			</div>
		</div>
	);
}