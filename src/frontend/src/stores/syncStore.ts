import type { SleepExportRecord, SyncInfo, SyncStatus } from "@/types/sleep";
import { create } from "zustand";

function buildCSV(records: SleepExportRecord[]): string {
  const header = [
    "sessionId",
    "startTime",
    "endTime",
    "totalHours",
    "deepPct",
    "remPct",
    "lightPct",
    "awakePct",
    "moodRating",
    "tags",
    "noteText",
  ].join(",");

  const rows = records.map((r) =>
    [
      String(r.sessionId),
      String(r.startTime),
      r.endTime !== undefined ? String(r.endTime) : "",
      r.totalHours.toFixed(2),
      r.deepPct.toFixed(1),
      r.remPct.toFixed(1),
      r.lightPct.toFixed(1),
      r.awakePct.toFixed(1),
      r.moodRating !== undefined ? String(r.moodRating) : "",
      `"${r.tags.join(";")}"`,
      r.noteText ? `"${r.noteText.replace(/"/g, '""')}"` : "",
    ].join(","),
  );

  return [header, ...rows].join("\n");
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

interface SyncState {
  syncStatus: SyncStatus;
  lastSyncAt: number | null;
  totalRecords: number;
  isExporting: boolean;
}

interface SyncActions {
  setSyncStatus: (status: SyncStatus) => void;
  updateSyncInfo: (info: SyncInfo) => void;
  setExporting: (b: boolean) => void;
  exportJSON: (data: SleepExportRecord[]) => void;
  exportCSV: (data: SleepExportRecord[]) => void;
}

export const useSyncStore = create<SyncState & SyncActions>((set) => ({
  syncStatus: "synced",
  lastSyncAt: null,
  totalRecords: 0,
  isExporting: false,

  setSyncStatus: (status) => set({ syncStatus: status }),

  updateSyncInfo: (info) =>
    set({
      syncStatus: info.status,
      lastSyncAt: info.lastSyncAt ?? null,
      totalRecords: info.totalRecords,
    }),

  setExporting: (b) => set({ isExporting: b }),

  exportJSON: (data) => {
    set({ isExporting: true });
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    triggerDownload(blob, `kairos-sleep-export-${Date.now()}.json`);
    set({ isExporting: false });
  },

  exportCSV: (data) => {
    set({ isExporting: true });
    const csv = buildCSV(data);
    const blob = new Blob([csv], { type: "text/csv" });
    triggerDownload(blob, `kairos-sleep-export-${Date.now()}.csv`);
    set({ isExporting: false });
  },
}));
