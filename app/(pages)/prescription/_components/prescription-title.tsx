type PrescriptionTitleProps = {
	nickname: string;
	name: string;
};

export function PrescriptionTitle({ nickname, name }: PrescriptionTitleProps) {
	return (
		<div className="text-center space-y-4">
			<div className="inline-block">
				<div className="text-5xl sm:text-6xl mb-4">🎭</div>
			</div>
			<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
				<span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
					{nickname}
				</span>
				<span className="text-gray-300">님은</span>
			</h2>
			<h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
				{name}
			</h3>
			<p className="text-gray-400 text-sm sm:text-base">입니다</p>
		</div>
	);
}