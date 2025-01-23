export interface Artist {
	name: string;
	id: number;
}
export function isArtist(arg: unknown): arg is Artist {
	return (
		typeof arg === "object" && // arg가 객체인지 확인
		arg !== null && // arg가 null이 아닌지 확인
		typeof (arg as Artist).name === "string" &&
		typeof (arg as Artist).id === "number"
	);
}

export interface Artwork {
	id: number;
	title: string;
	description: string;
	material: string;
	size: string;
	year: number;
	width: number;
	height: number;
	image_url: string;
	artist: Artist;
}

export interface ArtworkForm {
	artist_name: string;
	title: string;
	description: string;
	material: string;
	size: string;
	year: number;
	image_file: File;
}
export function isArtwork(arg: unknown): arg is Artwork {
	console.log(arg);
	return (
		typeof (arg as Artwork).id === "number" &&
		typeof (arg as Artwork).title === "string" &&
		typeof (arg as Artwork).description === "string" &&
		typeof (arg as Artwork).material === "string" &&
		typeof (arg as Artwork).size === "string" &&
		typeof (arg as Artwork).year === "number" &&
		typeof (arg as Artwork).width === "number" &&
		typeof (arg as Artwork).height === "number" &&
		typeof (arg as Artwork).image_url === "string" &&
		typeof (arg as Artwork).artist === "object" &&
		typeof (arg as Artwork).artist.name === "string" &&
		typeof (arg as Artwork).artist.id === "number" &&
		isArtist((arg as Artwork).artist)
	);
}
