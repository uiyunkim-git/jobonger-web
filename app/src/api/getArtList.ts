"use server";
import axios from "axios";

export const getArtList = async () => {
	const baseUrl = process.env.API_BASE_URL || "https://api.example.com";
	const apiURL = `${baseUrl}/art/art_work/`;
	console.log("API called");
	try {
		const response = await axios.get(apiURL);
		console.log("API response:", response.data);
		return response.data;
	} catch (err) {
		console.error("Error in getArtList:", err);
		throw err;
	}
};
