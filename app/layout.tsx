import type { ReactNode } from "react";
import "@solana/wallet-adapter-react-ui/styles.css";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Solana Mini Challenge CDMX",
	description: "Wallet connect, balance, and devnet transfer",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<body className="min-h-dvh text-white">{children}</body>
		</html>
	);
}
