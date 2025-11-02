"use client";
import { useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";
import { transferSol } from "@/lib/solana";

export default function TransferForm() {
  const { publicKey, sendTransaction, signTransaction } = useWallet();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("0.001");
  const [sig, setSig] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const onSend = async (): Promise<void> => {
    setErr(null);
    setSig(null);
  
    if (!publicKey) return setErr("Wallet not connected");
    if (!to.trim()) return setErr("Please enter a recipient address");
    const a = Number(amount);
    if (!Number.isFinite(a) || a <= 0) return setErr("Invalid amount");
  
    try {
      setSending(true);
      const txSig = await transferSol(
        publicKey,
        { sendTransaction, signTransaction },
        to.trim(),
        a
      );
      setSig(txSig);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Transfer failed");
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl border border-white/15
        bg-white/10 backdrop-blur-xl
        shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)]
      "
    >
      <div
        aria-hidden
        className="
          pointer-events-none absolute -inset-1
          rounded-2xl opacity-40
          [background:radial-gradient(60%_60%_at_50%_0%,rgba(99,102,241,.35),rgba(0,0,0,0))]
          blur-2xl
        "
      />
      <div className="relative p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight">Transfer SOL</h3>
        <p className="mt-1 text-sm text-white/70">
          Sending SOL to <span className="font-medium text-white">devnet</span>.
        </p>

        <div className="mt-4 grid gap-3 sm:gap-4">
          <label className="grid gap-1.5">
            <span className="text-sm text-white/80">Recipient address</span>
            <input
              className={`
                  w-full rounded-xl border bg-white/5 px-3 py-2.5 text-sm text-white
                  outline-none ring-0
                  ${!to && err === "Please enter a recipient address"
                    ? "border-rose-400/60"
                    : "border-white/15 focus:border-white/25"}
                `}
              placeholder="Ex: 4Nd1mZ…"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              autoComplete="off"
            />
          </label>

          <label className="grid gap-1.5">
            <span className="text-sm text-white/80">Amount (SOL)</span>
            <input
              className="
                w-full rounded-xl border border-white/15 bg-white/5
                px-3 py-2.5 text-sm text-white placeholder-white/40
                outline-none ring-0
                focus:border-white/25
              "
              placeholder="0.001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              inputMode="decimal"
            />
          </label>

          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onSend}
              disabled={!to || !amount || sending}
              className="
                inline-flex items-center justify-center
                rounded-xl px-4 py-2.5 text-sm font-medium
                text-white shadow-lg transition
                disabled:cursor-not-allowed disabled:opacity-60
                bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500
                hover:brightness-110 active:scale-[0.99] hover:cursor-pointer
              "
            >
              {sending ? "Sending…" : "Send"}
            </button>

            {sig && (
              <a
                href={`https://explorer.solana.com/tx/${sig}?cluster=devnet`}
                target="_blank"
                rel="noreferrer"
                className="
                  text-sm underline decoration-indigo-300/60 underline-offset-4
                  hover:decoration-indigo-200
                "
              >
                View tx: {sig.slice(0, 10)}…
              </a>
            )}
          </div>

          {err && (
            <p className="text-sm text-rose-300">
              {err}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
