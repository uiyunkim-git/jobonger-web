"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useArtStore } from "@/stores";
import { useSearchParams } from "next/navigation";
import { getArtList, selectArtList } from "@/api";
import { isArtwork } from "@/types";

export default function Page() {
	const artList = useArtStore().selectedArtworks;
	const artStore = useArtStore();
	const [currentIndex, setCurrentIndex] = useState(0);
	const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

	const selectedIds = useSearchParams()
		.get("selectedIds")
		?.split(",")
		.map(Number);

	useEffect(() => {
		if (!selectedIds) return;
		selectArtList(selectedIds).then((res) => {
			console.log(res);
			res.art_work_list.forEach((art) => {
				if (!isArtwork(art)) {
					throw new Error("Invalid artwork");
				}
			});
			artStore.setSelectedArtworks(res.art_work_list);
		});
	}, []);
	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) =>
				prevIndex === artList.length - 1 ? 0 : prevIndex + 1
			);
		}, 5000);
		console.log(artList.length);
		console.log(artList, "in useEffect");
		return () => clearInterval(interval);
	}, [artList]);

	const nextImage = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === artList.length - 1 ? 0 : prevIndex + 1
		);
	};

	const prevImage = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? artList.length - 1 : prevIndex - 1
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
			{artList.map((art, index) => (
				<div
					key={art.id}
					className={`absolute inset-0 h-full flex items-center justify-center transition-opacity duration-1000 ${
						index === currentIndex ? "opacity-100" : "opacity-0"
					}`}
					style={{ transition: "opacity 1s ease-in-out" }}
				>
					<div className="flex h-full items-center">
						{/* 이미지 부분 */}
						<div
							className="relative h-full flex-grow"
							style={{
								width: `${(art.width / art.height) * 100}vh`,
								height: "100vh",
							}}
						>
							<Image
								src={art.image_url}
								alt={art.title}
								fill
								ref={(el) => {
									imageRefs.current[index] = el;
								}}
								priority
							/>
						</div>

						{/* 설명 부분 */}
						<div className="w-[350px] h-full flex flex-col justify-end p-6 bg-black bg-opacity-80 text-white">
							<div className="text-2xl font-bold mb-2">{art.title}</div>
							<div className="text-lg mb-1 font-bold">{art.artist.name}</div>
							<div className="text-md mb-1 italic">{art.material}</div>
							<div className="text-sm mb-1 italic">{art.size}</div>
							<div className="text-sm italic">{art.description}</div>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
