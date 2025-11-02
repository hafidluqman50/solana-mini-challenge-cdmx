"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import BalanceCard from "@/components/BalanceCard";
import TransferForm from "@/components/TransferForm";
import { WalletContextProvider } from "@/components/WalletContextProvider";

export default function ClientApp() {
	return (
		<WalletContextProvider>
			{/* Hero background subtle blur/bokeh */}
			<div
				aria-hidden
				className="
          fixed inset-0 -z-10
          bg-[radial-gradient(1200px_600px_at_50%_-10%,#1f2937_0%,#0b0f19_60%,#0b0f19_100%)]
        "
			/>
			<main className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:py-14">
				<header className="grid gap-4 text-center">
					<h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
						Solana Mini Challenge – Devnet Transfer
					</h1>
					<div className="mx-auto">
						<WalletMultiButton />
					</div>
				</header>

				{/* Cards grid */}
				<section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
					<BalanceCard />
					<TransferForm />
				</section>

				<footer className="pt-2 text-center text-white/50">
					Network: <b>devnet</b>.
				</footer>
			</main>
		</WalletContextProvider>
	);
}
