import { AnswerRadio } from "./answer-radio";

type AnswerOptionsProps = {
	value: number | null;
	onChange: (value: number) => void;
};

export function AnswerOptions({ value, onChange }: AnswerOptionsProps) {
	return (
		<div className="w-full py-4 sm:py-6">
			<div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700">
				<div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-6 md:gap-8">
					<div className="flex justify-end">
						<span className="text-sm sm:text-base md:text-lg font-bold text-red-400 whitespace-nowrap">
							아니다
						</span>
					</div>

					<div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4">
						{[1, 2, 3, 4, 5].map((optionValue) => (
							<AnswerRadio 
								key={optionValue} 
								value={optionValue} 
								selected={value === optionValue} 
								onSelect={() => onChange(optionValue)} 
							/>
						))}
					</div>

					<div className="flex justify-start">
						<span className="text-sm sm:text-base md:text-lg font-bold text-blue-400 whitespace-nowrap">
							그렇다
						</span>
					</div>
				</div>
				
				{value === null && (
					<p className="text-center text-sm text-gray-400 mt-4 animate-pulse">
						답변을 선택해주세요
					</p>
				)}
			</div>
		</div>
	);
}