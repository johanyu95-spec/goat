"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StartPage() {
	const router = useRouter();
	
	useEffect(() => {
		router.replace("/intro");
	}, [router]);
	
	return (
		<div className="min-h-screen flex items-center justify-center bg-black">
			<div className="text-white">리다이렉트 중...</div>
		</div>
	);
}