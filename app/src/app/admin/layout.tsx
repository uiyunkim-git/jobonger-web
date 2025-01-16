import React from "react";

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return <div className="bg-white min-h-screen p-8">{children}</div>;
}
