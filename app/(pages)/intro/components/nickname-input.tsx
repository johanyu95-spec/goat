"use client";

import React from "react";

type NicknameInputProps = {
	value: string;
	onChange: (v: string) => void;
	maxLength?: number;
};

export function NicknameInput({ value, onChange, maxLength = 20 }: NicknameInputProps) {
	return (
		<div className="w-full space-y-3">
			<label htmlFor="nickname" className="block text-lg font-medium text-gray-200 text-center">
				닉네임을 입력해주세요
			</label>
			<input 
				id="nickname" 
				type="text" 
				value={value} 
				onChange={(e) => onChange(e.target.value)} 
				placeholder="예: 여행러버"
				className="w-full rounded-xl border-2 border-gray-600 bg-gray-800/50 backdrop-blur-sm px-6 py-4 text-center text-lg text-white placeholder:text-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
				maxLength={maxLength}
				autoFocus 
			/>
			<p className="text-xs text-gray-400 text-right">
				{value.length} / {maxLength}
			</p>
		</div>
	);
}