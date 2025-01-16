import { create } from "zustand";
import { Artwork } from "@/types";

type ArtStore = {
	selectedArtworks: Artwork[];
	setSelectedArtworks: (artworks: Artwork[]) => void;
	addSelectedArtwork: (artwork: Artwork) => void;
	removeSelectedArtwork: (artwork: Artwork) => void;
	artworkList: Artwork[];
	setArtworkList: (artworks: Artwork[]) => void;
};

export const useArtStore = create<ArtStore>((set) => ({
	selectedArtworks: [],
	setSelectedArtworks: (artworks) => set({ selectedArtworks: artworks }),
	addSelectedArtwork: (artwork) => {
		set((state) => {
			if (
				state.selectedArtworks.some(
					(selectedArtwork) => selectedArtwork.id === artwork.id
				)
			)
				return state;
			return {
				selectedArtworks: [...state.selectedArtworks, artwork],
			};
		});
	},
	removeSelectedArtwork: (artwork) =>
		set((state) => ({
			selectedArtworks: state.selectedArtworks.filter(
				(selectedArtwork) => selectedArtwork.id !== artwork.id
			),
		})),
	artworkList: [],
	setArtworkList: (artworks) => set({ artworkList: artworks }),
}));
