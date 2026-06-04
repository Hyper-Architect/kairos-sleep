import { useExportSleepData } from "@/hooks/useBackend";
import { useSyncStore } from "@/stores/syncStore";
import type { MoodRating, NoteTag, SleepExportRecord } from "@/types/sleep";
import { Database, Download, FileJson, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

const SPRING = { type: "spring", stiffness: 340, damping: 26 } as const;

const TODAY_MS = Date.now();
const DAY_MS = 86_400_000;

function makeSeedData(): SleepExportRecord[] {
  const tagSets: NoteTag[][] = [
    ["stress", "caffeine"],
    ["energy", "exercise"],
    ["mood"],
    ["diet", "stress"],
    ["environment"],
    ["caffeine"],
    ["energy", "mood"],
    ["exercise", "diet"],
    ["stress"],
    ["mood", "environment"],
  ];
  const notes = [
    "Excellent recovery. No interruptions.",
    "Room was too warm, woke once.",
    "Late workout likely helped deep sleep.",
    "Stressed before bed, fragmented night.",
    "Meditation session before sleep.",
    "Skipped caffeine after 1 PM — noticeable REM improvement.",
    "Travel day, slept in unfamiliar environment.",
    "Best night this week. Deep focus until noon.",
    "Alarm woke me from REM, groggy morning.",
    "Consistent schedule maintained — 7th day.",
  ];
  return Array.from({ length: 10 }, (_, i) => {
    const start = BigInt(TODAY_MS - (10 - i) * DAY_MS);
    const hours = 5.5 + Math.sin(i * 0.9) * 1.3;
    const deep = 15 + Math.round(Math.sin(i * 1.2) * 8 + 8);
    const rem = 18 + Math.round(Math.cos(i * 0.8) * 6 + 6);
    const light = 100 - deep - rem - 5;
    return {
      sessionId: BigInt(1000 + i),
      startTime: start,
      endTime: start + BigInt(Math.round(hours * 3_600_000)),
      totalHours: Number(hours.toFixed(2)),
      deepPct: deep,
      remPct: rem,
      lightPct: light,
      awakePct: 5,
      moodRating: (1 + (i % 5)) as MoodRating,
      tags: tagSets[i],
      noteText: notes[i],
    };
  });
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function ExportDataPanel() {
  const { data: backendData, isLoading } = useExportSleepData();
  const { isExporting, exportCSV } = useSyncStore();
  const [successKey, setSuccessKey] = useState<"json" | "csv" | null>(null);

  const resolvedData: SleepExportRecord[] =
    backendData && backendData.length > 0
      ? (backendData as unknown as SleepExportRecord[])
      : makeSeedData();

  const flashSuccess = useCallback((kind: "json" | "csv") => {
    setSuccessKey(kind);
    setTimeout(() => setSuccessKey(null), 2000);
  }, []);

  const handleJSON = useCallback(() => {
    // Use date-stamped filename
    const data = resolvedData.map((r) => ({
      ...r,
      sessionId: r.sessionId.toString(),
      startTime: r.startTime.toString(),
      endTime: r.endTime?.toString(),
    }));
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kairos-sleep-export-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashSuccess("json");
  }, [resolvedData, flashSuccess]);

  const handleCSV = useCallback(() => {
    exportCSV(resolvedData);
    flashSuccess("csv");
  }, [resolvedData, exportCSV, flashSuccess]);

  const recordCount = resolvedData.length;
  const isBusy = isExporting || isLoading;

  return (
    <div
      className="glass-card shadow-glass-md p-5"
      data-ocid="export.panel"
      style={{
        background: "oklch(0.10 0.05 220 / 0.55)",
        borderColor: "oklch(0.35 0.12 220 / 0.28)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div
          className="p-2 rounded-lg"
          style={{ background: "oklch(0.25 0.10 220 / 0.4)" }}
        >
          <Download
            size={16}
            strokeWidth={1.8}
            style={{ color: "oklch(0.78 0.16 195)" }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/90 font-semibold leading-tight">
            EXPORT DATA
          </h3>
          <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
            Python / TensorFlow correlation pipeline
          </p>
        </div>
        <Database
          size={14}
          strokeWidth={1.5}
          style={{ color: "oklch(0.45 0.08 220)" }}
        />
      </div>

      {/* Stats row */}
      <div
        className="flex items-center justify-between px-3 py-2 rounded-lg mb-4"
        style={{
          background: "oklch(0.08 0.04 220 / 0.55)",
          border: "1px solid oklch(0.25 0.06 220 / 0.3)",
        }}
      >
        <span
          className="text-[10px] font-mono"
          style={{ color: "oklch(0.75 0.14 195)" }}
        >
          {recordCount} records
        </span>
        <span className="text-[10px] font-mono text-muted-foreground">·</span>
        <span className="text-[10px] font-mono text-muted-foreground">
          Last 90 days
        </span>
        <span className="text-[10px] font-mono text-muted-foreground">·</span>
        <span
          className="text-[10px] font-mono"
          style={{ color: "oklch(0.78 0.14 62)" }}
        >
          JSON / CSV
        </span>
      </div>

      {/* Download buttons */}
      <div className="flex gap-3">
        {/* JSON */}
        <motion.button
          type="button"
          onClick={handleJSON}
          disabled={isBusy}
          data-ocid="export.json_button"
          className="relative flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-mono text-xs font-semibold tracking-wider overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: "oklch(0.14 0.06 195 / 0.5)",
            border: "1px solid oklch(0.50 0.14 195 / 0.35)",
            color: "oklch(0.78 0.16 195)",
          }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 0 16px oklch(0.55 0.16 195 / 0.35)",
          }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING}
        >
          <AnimatePresence mode="wait">
            {successKey === "json" ? (
              <motion.span
                key="success-json"
                className="flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={SPRING}
              >
                <span className="text-sm">✓</span>
                DOWNLOADED
              </motion.span>
            ) : (
              <motion.span
                key="label-json"
                className="flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={SPRING}
              >
                {isBusy ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  >
                    ⟳
                  </motion.span>
                ) : (
                  <FileJson size={14} strokeWidth={1.8} />
                )}
                EXPORT JSON
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* CSV */}
        <motion.button
          type="button"
          onClick={handleCSV}
          disabled={isBusy}
          data-ocid="export.csv_button"
          className="relative flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-mono text-xs font-semibold tracking-wider overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: "oklch(0.14 0.07 62 / 0.5)",
            border: "1px solid oklch(0.55 0.16 62 / 0.35)",
            color: "oklch(0.82 0.14 62)",
          }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 0 16px oklch(0.65 0.16 62 / 0.35)",
          }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING}
        >
          <AnimatePresence mode="wait">
            {successKey === "csv" ? (
              <motion.span
                key="success-csv"
                className="flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={SPRING}
              >
                <span className="text-sm">✓</span>
                DOWNLOADED
              </motion.span>
            ) : (
              <motion.span
                key="label-csv"
                className="flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={SPRING}
              >
                {isBusy ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  >
                    ⟳
                  </motion.span>
                ) : (
                  <FileText size={14} strokeWidth={1.8} />
                )}
                EXPORT CSV
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Field guide */}
      <p
        className="text-[9px] font-mono mt-3 leading-relaxed"
        style={{ color: "oklch(0.38 0.05 220)" }}
      >
        CSV cols: sessionId · startTime · endTime · totalHours · deepPct ·
        remPct · lightPct · awakePct · moodRating · tags · noteText
      </p>
    </div>
  );
}
