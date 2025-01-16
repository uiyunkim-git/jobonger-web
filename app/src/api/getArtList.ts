"use server";
import axios from "axios";

export const getArtList = async () => {
	const baseUrl =
		"http://jobonger-api-env.eba-rmwwpza2.ap-northeast-2.elasticbeanstalk.com";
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
