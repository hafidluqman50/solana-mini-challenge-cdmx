"use client";

import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useEffect, useMemo, useState } from "react";

export default function BalanceCard() {
  const { connection } = useConnection();
  const { publicKey } = useWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const address = useMemo(() => publicKey?.toBase58() ?? "", [publicKey]);

  const fetchBalance = async () => {
    if (!publicKey) return;
    setLoading(true);
    setErr(null);
    try {
      const lamports = await connection.getBalance(publicKey, "processed");
      setBalance(lamports / LAMPORTS_PER_SOL);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to fetch balance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address]);

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
    } catch(e: unknown) {
      console.log(e)
    }
  };

  if (!publicKey) {
    return (
      <div
        className="
          relative overflow-hidden rounded-2xl border border-white/15
          bg-white/10 backdrop-blur-xl
          shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)]
          p-5 sm:p-6
        "
      >
        <p className="text-sm text-white/70">Connect your wallet terlebih dulu.</p>
      </div>
    );
  }

  return (
    <div
      className="
        relative overflow-hidden rounded-2xl border border-white/15
        bg-white/10 backdrop-blur-xl
        shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)]
      "
    >
      {/* glow lembut */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute -inset-1 rounded-2xl opacity-40
          [background:radial-gradient(60%_60%_at_50%_0%,rgba(16,185,129,.28),rgba(0,0,0,0))]
          blur-2xl
        "
      />
      <div className="relative p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight">Wallet</h3>

        <div className="mt-3 grid gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-white/70">Address</span>
            <div className="flex items-center gap-2">
              <code className="rounded-lg bg-white/5 px-2 py-1 text-xs text-white/80">
                {address.slice(0, 8)}…{address.slice(-8)}
              </code>
              <button
                type="button"
                onClick={copy}
                className="
                  rounded-lg border border-white/15 bg-white/10 px-2 py-1
                  text-xs text-white/80 hover:bg-white/15 active:scale-[0.98]
                "
                title="Copy address"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-white/70">Balance</span>
            {loading ? (
              <span className="inline-block h-5 w-28 animate-pulse rounded-md bg-white/10" />
            ) : (
              <span className="text-base font-medium text-white">
                {balance?.toFixed(4)} <span className="text-white/70">SOL</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={fetchBalance}
            disabled={loading}
            className="
              inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm
              font-medium text-white shadow transition
              disabled:cursor-not-allowed disabled:opacity-60
              bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-500
              hover:brightness-110 active:scale-[0.99] hover:cursor-pointer
            "
          >
            {loading ? "Refreshing…" : "Refresh"}
          </button>

          {err && <span className="text-xs text-rose-300">{err}</span>}
        </div>
      </div>
    </div>
  );
}
