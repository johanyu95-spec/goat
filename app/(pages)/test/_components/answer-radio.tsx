type AnswerRadioProps = {
	value: number;
	selected: boolean;
	onSelect: () => void;
};

const RADIO_STYLES = {
	1: {
		size: "w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20",
		borderWidth: "border-[3px] sm:border-4",
		borderColor: "border-red-500",
		shadow: "shadow-[0_0_20px_rgba(239,68,68,0.8)]",
		bg: "bg-red-500/10"
	},
	2: {
		size: "w-10 h-10 sm:w-13 sm:h-13 md:w-16 md:h-16",
		borderWidth: "border-2 sm:border-[3px]",
		borderColor: "border-red-400",
		shadow: "shadow-[0_0_15px_rgba(248,113,113,0.6)]",
		bg: "bg-red-400/10"
	},
	3: {
		size: "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12",
		borderWidth: "border-2 sm:border-[3px]",
		borderColor: "border-gray-400",
		shadow: "shadow-[0_0_12px_rgba(156,163,175,0.5)]",
		bg: "bg-gray-400/10"
	},
	4: {
		size: "w-10 h-10 sm:w-13 sm:h-13 md:w-16 md:h-16",
		borderWidth: "border-2 sm:border-[3px]",
		borderColor: "border-blue-400",
		shadow: "shadow-[0_0_15px_rgba(96,165,250,0.6)]",
		bg: "bg-blue-400/10"
	},
	5: {
		size: "w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20",
		borderWidth: "border-[3px] sm:border-4",
		borderColor: "border-blue-500",
		shadow: "shadow-[0_0_20px_rgba(59,130,246,0.8)]",
		bg: "bg-blue-500/10"
	},
};

export function AnswerRadio({ value, selected, onSelect }: AnswerRadioProps) {
	const style = RADIO_STYLES[value as keyof typeof RADIO_STYLES];

	return (
		<button
			type="button"
			onClick={onSelect}
			className={`
				${style.size}
				${style.borderWidth}
				${style.borderColor}
				${style.shadow}
				${style.bg}
				aspect-square
				rounded-full
				transition-all
				duration-300
				hover:scale-110
				active:scale-95
				flex-shrink-0
				relative
				flex items-center justify-center
				${selected ? 'ring-4 ring-white/50' : ''}
			`}
			aria-label={`답변 ${value}`}
		>
			{selected && (
				<span 
					className="block rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.9)] animate-pulse" 
					style={{ width: "50%", height: "50%" }} 
					aria-hidden 
				/>
			)}
		</button>
	);
}