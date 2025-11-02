# Solana Mini Challenge – Devnet Wallet Transfer

A minimal Solana dApp built with **Next.js 16**, **TailwindCSS 4**, and **Solana Wallet Adapter**.  
Users can connect their wallet, view live SOL balance on **Devnet**, and send transactions with full validation and transparent Explorer links.

---

## ✨ Features

- 🔗 **Wallet Connect** – Phantom, Solflare, Torus, Ledger, AlphaWallet  
- 💰 **Live Balance** – Fetches and refreshes SOL balance in real time  
- 🚀 **Transfer SOL** – Send SOL on Devnet with transaction signature shown  
- 💎 **Airdrop 1 SOL** – Quick faucet for testing (no external faucet needed)  
- 🧊 **Glassmorphism UI** – Gradient design with smooth transitions  
- ✅ **Validation** – Empty/invalid address, wrong amount, or wallet not connected  
- 🌐 **Fully Deployable** – Works on Bun + Vercel with zero config

---

## 🧠 Tech Stack

- [Next.js 16](https://nextjs.org/)
- [TailwindCSS 4](https://tailwindcss.com/)
- [@solana/web3.js](https://solana-labs.github.io/solana-web3.js/)
- [@solana/wallet-adapter](https://github.com/solana-labs/wallet-adapter)
- [Bun](https://bun.sh/) Runtime  
- [Vercel](https://vercel.com/) Deployment

---

## 🧩 Project Structure

app/
│  layout.tsx
│  page.tsx
│  globals.css
components/
│  BalanceCard.tsx
│  TransferForm.tsx
│  WalletContextProvider.tsx
│  ClientApp.tsx
lib/
│  solana.ts
public/
│  (optional screenshots or icons)
.env.example
package.json
vercel.json
tsconfig.json
README.md

---

## ⚙️ Local Setup (Bun)

```bash
# 1️⃣ Install dependencies
bun install

# 2️⃣ Copy environment example
cp .env.example .env

# 3️⃣ Run locally
bun run --bun next dev

# 4️⃣ Build & start (optional)
bun run --bun next build
bun run --bun next start

## Testing
1) Switch wallet to Devnet (Phantom/Solflare).
2) Click “Airdrop 1 SOL”, wait for confirmation, then “Refresh”.
3) Enter recipient (e.g., your second account) and amount 0.001 SOL.
4) Click “Send” → open the Explorer link and verify the transaction is Confirmed.
5) Refresh balance.