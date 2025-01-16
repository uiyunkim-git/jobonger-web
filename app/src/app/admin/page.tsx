"use client";

import { getArtList } from "@/api";
import { ArtCard } from "@/components/ArtCard";
import { Artwork, isArtwork } from "@/types";
import { useEffect } from "react";
import { useArtStore } from "@/stores";
import { useRouter } from "next/navigation"; // 변경된 부분

export default function Page() {
	const artStore = useArtStore();
	const router = useRouter(); // 변경된 부분
	const handleSubmit = () => {
		// 선택된 artworks의 id를 추출
		const selectedIds = artStore.selectedArtworks.map((art) => art.id);
		router.push(`/?selectedIds=${selectedIds.join(",")}`); // App Router에서 URL 변경
	};
	useEffect(() => {
		let isMounted = true;
		const verifiedArtList: Artwork[] = [];

		getArtList()
			.then((res) => {
				if (isMounted) {
					console.log("API response received:", res);
					//verify type Artwork[]
					console.log(res);
					if (!res.art_work_list) {
						console.error("API response is not valid");
						return;
					}
					res.art_work_list.map((art: unknown) => {
						if (isArtwork(art)) {
							verifiedArtList.push(art);
						}
						return isArtwork(art);
					});
					artStore.setArtworkList(verifiedArtList);
				}
			})
			.catch((err) => {
				if (isMounted) {
					console.error("Error fetching API:", err);
				}
			});

		return () => {
			isMounted = false; // 컴포넌트 언마운트 시 실행 중단
		};
	}, []);

	return (
		<div className="w-full flex items-center justify-center">
			<div
				className=" fixed bottom-8 right-8 btn bg-primary text-white border-none"
				onClick={handleSubmit}
			>
				Submit
			</div>
			<div className="flex flex-col w-full h-full container items-center">
				<div className=" font-bold text-xl mb-12 w-full">
					Select artwork to display
				</div>
				<div className="flex flex-wrap gap-4 ">
					{artStore.artworkList.map((art) => (
						<ArtCard
							key={art.id}
							artwork={art}
							isChecked={!artStore.selectedArtworks.includes(art)}
							onClick={() => {
								console.log(artStore.selectedArtworks);
								return artStore.selectedArtworks.includes(art)
									? artStore.removeSelectedArtwork(art)
									: artStore.addSelectedArtwork(art);
							}}
							// isChecked={!selectedArtwork.includes(art.id.toString())}
							// onClick={() =>
							// 	selectedArtwork.includes(art.id.toString())
							// 		? setSelectedArtwork(
							// 				selectedArtwork.filter((id) => id !== art.id.toString())
							// 		  )
							// 		: setSelectedArtwork([...selectedArtwork, art.id.toString()])
							// }
						/>
					))}
				</div>
			</div>
		</div>
	);
}
