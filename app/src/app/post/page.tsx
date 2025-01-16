"use client";
import React, { useState } from "react";
import { postArtwork } from "@/api";

export default function ArtUploadForm() {
	// 폼 데이터 상태 관리
	const [formData, setFormData] = useState({
		artist_name: "",
		title: "",
		description: "",
		material: "",
		size: "",
		year: "",
	});
	const [imageFile, setImageFile] = useState<File | null>(null);

	// 입력 값 변경 핸들러
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	// 파일 선택 핸들러
	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0] || null;
		setImageFile(file);
	};

	// API 요청 핸들러
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!imageFile) {
			alert("이미지 파일을 선택해주세요.");
			return;
		}

		// FormData 객체 생성
		const data = new FormData();
		data.append("artist_name", formData.artist_name);
		data.append("title", formData.title);
		data.append("description", formData.description);
		data.append("material", formData.material);
		data.append("size", formData.size);
		data.append("year", formData.year);
		data.append("image_file", imageFile);

		try {
			// 서버에 데이터 전송
			const response = await postArtwork(data);

			alert("작품이 성공적으로 업로드되었습니다!");
			console.log(response);
		} catch (error) {
			console.error(error);
			alert("업로드 중 오류가 발생했습니다.");
		}
	};

	return (
		<div className="max-w-xl mx-auto p-8 bg-gray-100 shadow-md rounded-md">
			<h2 className="text-2xl font-bold mb-6">작품 업로드</h2>
			<form onSubmit={handleSubmit} encType="multipart/form-data">
				{/* 작가 이름 */}
				<label className="block mb-4">
					<span className="font-semibold">Artist Name *</span>
					<input
						type="text"
						name="artist_name"
						value={formData.artist_name}
						onChange={handleChange}
						className="w-full p-2 border rounded mt-2 "
						required
					/>
				</label>

				{/* 작품 제목 */}
				<label className="block mb-4">
					<span className="font-semibold">Title *</span>
					<input
						type="text"
						name="title"
						value={formData.title}
						onChange={handleChange}
						className="w-full p-2 border rounded mt-2 "
						required
					/>
				</label>

				{/* 설명 */}
				<label className="block mb-4">
					<span className="font-semibold">Description *</span>
					<textarea
						name="description"
						value={formData.description}
						onChange={handleChange}
						className="w-full p-2 border rounded mt-2 "
						required
					/>
				</label>

				{/* 재료 */}
				<label className="block mb-4">
					<span className="font-semibold">Material *</span>
					<input
						type="text"
						name="material"
						value={formData.material}
						onChange={handleChange}
						className="w-full p-2 border rounded mt-2 "
						required
					/>
				</label>

				{/* 크기 */}
				<label className="block mb-4">
					<span className="font-semibold">Size *</span>
					<input
						type="text"
						name="size"
						value={formData.size}
						onChange={handleChange}
						className="w-full p-2 border rounded mt-2 "
						required
					/>
				</label>

				{/* 연도 */}
				<label className="block mb-4">
					<span className="font-semibold">Year *</span>
					<input
						type="number"
						name="year"
						value={formData.year}
						onChange={handleChange}
						className="w-full p-2 border rounded mt-2 "
						required
					/>
				</label>

				{/* 이미지 파일 업로드 */}
				<label className="block mb-6">
					<span className="font-semibold">Upload Image *</span>
					<input
						type="file"
						accept="image/*"
						onChange={handleFileChange}
						className="w-full mt-2 "
						required
					/>
				</label>

				{/* 전송 버튼 */}
				<button
					type="submit"
					className="w-full bg-blue-500  py-2 rounded hover:bg-blue-600 transition"
					onClick={handleSubmit}
				>
					Upload
				</button>
			</form>
		</div>
	);
}
