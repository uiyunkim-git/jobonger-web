"use server";
import axios from "axios";

export const selectArtList = async (ids: number[]) => {
	const baseUrl = process.env.API_BASE_URL || "https://api.example.com";
	const apiURL = `${baseUrl}/art/art_work/carousel/`;
	console.log("API URL:", apiURL);
	console.log("ids:", ids);

	// ids 배열을 요청 본문에 전달
	try {
		const response = await axios.post(apiURL, {
			art_work_id_list: ids,
		});
		return response.data; // 응답 데이터를 반환
	} catch (error) {
		console.error("Error fetching API:", error);
		throw error; // 오류를 호출한 쪽으로 전달
	}
};
