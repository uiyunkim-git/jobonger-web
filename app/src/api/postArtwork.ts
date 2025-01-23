"use server";
import axios from "axios";

const baseUrl =
	"http://jobonger-api-env.eba-rmwwpza2.ap-northeast-2.elasticbeanstalk.com";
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
