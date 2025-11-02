import {
	Connection,
	clusterApiUrl,
	LAMPORTS_PER_SOL,
	PublicKey,
	SystemProgram,
	Transaction,
} from "@solana/web3.js";

export const NETWORK = "devnet";
export const connection = new Connection(clusterApiUrl(NETWORK), "confirmed");

export async function transferSol(
	fromPubkey: PublicKey,
	opts: {
		sendTransaction?: (tx: Transaction, conn: Connection) => Promise<string>;
		signTransaction?: (tx: Transaction) => Promise<Transaction>;
	},
	toAddress: string,
	solAmount: number,
) {
	if (!fromPubkey) throw new Error("Wallet not connected");
	if (solAmount <= 0 || !Number.isFinite(solAmount)) {
		throw new Error("Amount must be > 0");
	}

	const toPubkey = new PublicKey(toAddress);
	const lamports = Math.floor(solAmount * LAMPORTS_PER_SOL);

	const ix = SystemProgram.transfer({
		fromPubkey,
		toPubkey,
		lamports,
	});

	const { blockhash, lastValidBlockHeight } =
		await connection.getLatestBlockhash("confirmed");

	const tx = new Transaction().add(ix);
	tx.feePayer = fromPubkey;
	tx.recentBlockhash = blockhash;

	let sig: string;

	if (opts.sendTransaction) {
		sig = await opts.sendTransaction(tx, connection);
	} else if (opts.signTransaction) {
		const signed = await opts.signTransaction(tx);
		sig = await connection.sendRawTransaction(signed.serialize(), {
			skipPreflight: false,
		});
	} else {
		throw new Error("No wallet signer provided");
	}

	const conf = await connection.confirmTransaction(
		{ signature: sig, blockhash, lastValidBlockHeight },
		"confirmed",
	);
	if (conf.value.err) throw new Error("Transaction failed");

	return sig;
}
