"use server";
import axios from "axios";

const baseUrl = process.env.API_BASE_URL || "https://api.example.com";
const apiURL = `${baseUrl}/art/art_work/upload/`;

export const postArtwork = async (formData: FormData) => {
	try {
		const response = await axios.post(apiURL, formData, {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});
		return response.data;
	} catch (error) {
		console.error(error);
	}
};
