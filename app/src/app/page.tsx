"use client";
import Image from "next/image";
import { useState } from "react";

export default function Page() {
	const dumyArts: {
		id: number;
		title: string;
		description: string;
		imageUrl: string;
	}[] = [
		{
			id: 1,
			title: "Art 1",
			description: "Description 1",
			imageUrl: "/image.png",
		},
		{
			id: 2,
			title: "Art 2",
			description: "Description 2",
			imageUrl: "/image copy.png",
		},
		{
			id: 3,
			title: "Art 3",
			description: "Description 3",
			imageUrl: "/image copy.png",
		},
		{
			id: 4,
			title: "Art 4",
			description: "Description 4",
			imageUrl: "/image copy.png",
		},
	];
	const [current, setCurrent] = useState(1);
	return (
		<div className=" h-[90vh] relative p-4">
			<div className="carousel w-full h-full" id={"carousel"}>
				<div className="fixed left-5 right-5 flex top-1/2 -translate-y-1/2 transform justify-between z-20">
					<a
						href={"#" + ((current - 1) % 4 || 4)}
						className="btn btn-circle btn-primary text-white bg-base-200 bg-opacity-75 border-none"
						onClick={() => {
							const carousel = document.getElementById("carousel");
							carousel?.scrollTo({
								left: carousel.scrollLeft - carousel.clientWidth,
								behavior: "smooth",
							});
						}}
					>
						❮
					</a>
					<a
						href={"#" + ((current + 1) % 4 || 4)}
						className="btn btn-circle btn-primary text-white bg-base-200 bg-opacity-75 border-none"
						onClick={() => {
							setCurrent((current + 1) % 4 || 4);
						}}
					>
						❯
					</a>
				</div>
				{dumyArts.map((art, index) => (
					<div
						key={index + 1}
						id={(index + 1).toString()}
						className="carousel-item relative w-full flex-col flex"
					>
						<div className="z-20 text-white">{index + 1}</div>
						<div className="w-full h-[80vh] relative">
							<Image
								src={art.imageUrl}
								alt={art.title}
								fill
								className="object-contain"
							/>
						</div>
						<div className="text-white w-full flex justify-center">
							<div className="w-[500px] text-sm mt-12">
								<h1>{art.title}</h1>
								<p>{art.description}</p>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
