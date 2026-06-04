import { useGetSyncInfo } from "@/hooks/useBackend";
import { useSyncStore } from "@/stores/syncStore";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

const SPRING = { type: "spring", stiffness: 380, damping: 28 } as const;

function formatTime(ts: number | null): string | null {
  if (!ts) return null;
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function SyncStatusBadge() {
  const { data: syncInfo, refetch } = useGetSyncInfo();
  const { syncStatus, lastSyncAt, updateSyncInfo } = useSyncStore();

  // Mirror latest backend info into store
  useEffect(() => {
    if (syncInfo) updateSyncInfo(syncInfo);
  }, [syncInfo, updateSyncInfo]);

  const lastTime = formatTime(lastSyncAt);

  // Determine display config
  const cfg = {
    synced: {
      symbol: "✓",
      label: "SYNCED",
      sublabel: lastTime ? `Last sync: ${lastTime}` : "Up to date",
      textColor: "oklch(0.78 0.16 195)",
      borderColor: "oklch(0.45 0.14 195 / 0.35)",
      bg: "oklch(0.12 0.06 195 / 0.45)",
      glow: "0 0 12px oklch(0.55 0.18 195 / 0.3)",
      spin: false,
    },
    syncing: {
      symbol: "⟳",
      label: "SYNCING...",
      sublabel: "Uploading data",
      textColor: "oklch(0.82 0.14 62)",
      borderColor: "oklch(0.55 0.14 62 / 0.35)",
      bg: "oklch(0.12 0.07 62 / 0.45)",
      glow: "0 0 12px oklch(0.65 0.16 62 / 0.3)",
      spin: true,
    },
    error: {
      symbol: "✗",
      label: "SYNC ERROR",
      sublabel: "Tap to retry",
      textColor: "oklch(0.75 0.18 28)",
      borderColor: "oklch(0.50 0.18 28 / 0.35)",
      bg: "oklch(0.12 0.07 28 / 0.45)",
      glow: "0 0 10px oklch(0.55 0.18 28 / 0.2)",
      spin: false,
    },
  } as const;

  const c = cfg[syncStatus ?? "synced"];
  const spinRef = useRef(0);
  if (c.spin) spinRef.current += 360;

  return (
    <motion.button
      type="button"
      onClick={() => refetch()}
      data-ocid="header.sync_status"
      aria-label={`Sync status: ${c.label}. ${c.sublabel}`}
      className="flex flex-col items-end gap-0.5 cursor-pointer select-none"
      whileTap={{ scale: 0.94 }}
      transition={SPRING}
    >
      <motion.div
        layout
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
        style={{
          background: c.bg,
          border: `1px solid ${c.borderColor}`,
          boxShadow: c.glow,
        }}
        animate={{ opacity: 1, scale: 1 }}
        initial={{ opacity: 0, scale: 0.9 }}
        transition={SPRING}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={c.symbol}
            className="text-sm leading-none"
            style={{ color: c.textColor }}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{
              opacity: 1,
              rotate: 0,
              scale: 1,
            }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={SPRING}
          >
            {c.symbol}
          </motion.span>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.span
            key={c.label}
            className="text-[10px] font-mono font-semibold tracking-widest"
            style={{ color: c.textColor }}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={SPRING}
          >
            {c.label}
          </motion.span>
        </AnimatePresence>

        {/* Pulsing dot for syncing state */}
        {syncStatus === "syncing" && (
          <motion.span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: c.textColor }}
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{
              duration: 1.2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.div>

      <motion.span
        key={c.sublabel}
        className="text-[9px] font-mono pr-1"
        style={{ color: "oklch(0.45 0.06 220)" }}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.08 }}
      >
        {c.sublabel}
      </motion.span>
    </motion.button>
  );
}
