"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Page() {
	const dumyArts = [
		{
			id: 1,
			title: "Tropical Organism",
			description:
				"A vivid display of warm colors representing the tropical heat.",
			type: "Oil on canvass",
			size: "40x30 inches",
			imageUrl: "/sample1.png",
			artist: "June Kim",
		},
		{
			id: 2,
			title: "Tropical Reflection",
			description: "A serene sunset reflecting on the water surface.",
			type: "Oil on canvas",
			size: "40x30 inches",
			imageUrl: "/sample2.png",
			artist: "June Kim",
		},
		{
			id: 3,
			title: "Tropical Horizon",
			description:
				"A vibrant scene capturing the essence of a tropical evening.",
			type: "Oil on canvas",
			size: "40x30 inches",
			imageUrl: "/sample3.png",
			artist: "June Kim",
		},
	];

	const [currentIndex, setCurrentIndex] = useState(0);
	const [aspectRatios, setAspectRatios] = useState<number[]>(
		new Array(dumyArts.length).fill(1)
	);
	const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

	// 자동 전환 타이머 설정 (5초마다 전환)
	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) =>
				prevIndex === dumyArts.length - 1 ? 0 : prevIndex + 1
			);
		}, 5000);
		return () => clearInterval(interval);
	}, [dumyArts.length]);

	// 이미지 로드 후 비율 계산
	const handleImageLoad = (index: number) => {
		const imgElement = imageRefs.current[index];
		if (imgElement) {
			const { naturalWidth, naturalHeight } = imgElement;
			const ratio = naturalWidth / naturalHeight;
			const newRatios = [...aspectRatios];
			newRatios[index] = ratio;
			setAspectRatios(newRatios);
		}
		console.log(aspectRatios);
	};

	const nextImage = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === dumyArts.length - 1 ? 0 : prevIndex + 1
		);
	};

	const prevImage = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? dumyArts.length - 1 : prevIndex - 1
		);
	};

	return (
		<div className="relative h-screen w-full bg-black flex items-center justify-center px-4">
			{/* 좌우 이동 버튼 */}
			<button
				onClick={prevImage}
				className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl z-10"
			>
				&lt;
			</button>
			<button
				onClick={nextImage}
				className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl z-10"
			>
				&gt;
			</button>

			{/* 이미지와 설명 */}
			{dumyArts.map((art, index) => (
				<div
					key={art.id}
					className={`absolute inset-0 h-full flex items-center justify-center transition-opacity duration-1000 ${
						index === currentIndex ? "opacity-100" : "opacity-0"
					}`}
					style={{ transition: "opacity 1s ease-in-out" }}
				>
					<div
						className="flex h-full items-center"
						style={{
							width: `${aspectRatios[index] * 100}vh`, // 각 이미지 비율에 따라 동적으로 너비 조절
							height: "100vh",
						}}
					>
						{/* 이미지 부분 */}
						<div className="relative h-full w-full">
							<Image
								src={art.imageUrl}
								alt={art.title}
								fill
								ref={(el) => (imageRefs.current[index] = el)}
								onLoadingComplete={() => handleImageLoad(index)}
								style={{ objectFit: "contain" }}
								priority
							/>
						</div>

						{/* 설명 부분 */}
						<div className="w-[350px] h-full flex flex-col justify-end p-6 bg-black bg-opacity-80 text-white">
							<div className="text-2xl font-bold mb-2">{art.title}</div>
							<div className="text-lg mb-1 font-bold">{art.artist}</div>
							<div className="text-md mb-1 italic">{art.type}</div>
							<div className="text-sm mb-1 italic">{art.size}</div>
							<div className="text-sm italic">{art.description}</div>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
