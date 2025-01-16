import { Artwork } from "@/types";
import React from "react";
import Image from "next/image";

interface ArtCardProps {
	artwork: Artwork;
	onClick?: () => void;
	isChecked?: boolean;
}
export const ArtCard = ({
	artwork,
	onClick,
	isChecked = true,
}: ArtCardProps) => {
	return (
		<div
			className={
				isChecked
					? `card bg-white w-60 shadow-xl rounded-none opacity-100 transition-all duration-300 ease-in-out`
					: `card bg-white w-60 shadow-lg  rounded-none opacity-20 transition-all duration-300 ease-in-out`
			}
			onClick={onClick}
		>
			<figure className="px-10 pt-10 relative h-60">
				<Image
					src={artwork.image_url}
					alt={artwork.title}
					className=""
					fill
					objectFit="cover"
				/>
			</figure>
			<div className="card-body items-start text-start px-4 py-2 h-20 ">
				<h2 className="card-title max-h-12 text-base overflow-ellipsis">
					{artwork.title}
				</h2>
				<p className=" overflow-ellipsis text-sm max-h-8 whitespace-pre-wrap italic">
					{artwork.title}
				</p>
			</div>
		</div>
	);
};
// Compare this snippet from jobongo/src/app/page.tsx:
