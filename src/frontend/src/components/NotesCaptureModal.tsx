import { useSaveWakeNote } from "@/hooks/useBackend";
import { useNotesStore } from "@/stores/notesStore";
import type { MoodRating, NoteTag } from "@/types/sleep";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ── Constants ──────────────────────────────────────────────────────────────

const MOODS: { rating: MoodRating; emoji: string; label: string }[] = [
  { rating: 1, emoji: "😴", label: "Very Poor" },
  { rating: 2, emoji: "😞", label: "Poor" },
  { rating: 3, emoji: "😐", label: "Neutral" },
  { rating: 4, emoji: "😊", label: "Good" },
  { rating: 5, emoji: "😄", label: "Excellent" },
];

const ALL_TAGS: NoteTag[] = [
  "stress",
  "energy",
  "mood",
  "environment",
  "exercise",
  "diet",
  "caffeine",
];

// Spring configs
const SPRING_SNAPPY = { type: "spring" as const, stiffness: 420, damping: 32 };
const SPRING_BOUNCE = { type: "spring" as const, stiffness: 500, damping: 28 };

// ── Sub-components ─────────────────────────────────────────────────────────

function MoodChip({
  mood,
  selected,
  onSelect,
}: {
  mood: (typeof MOODS)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      data-ocid={`notes.mood_chip.${mood.rating}`}
      whileTap={{ scale: 0.88 }}
      animate={selected ? { scale: 1.12 } : { scale: 1 }}
      transition={SPRING_BOUNCE}
      aria-label={mood.label}
      aria-pressed={selected}
      className="flex flex-col items-center gap-1.5 px-2 py-2.5 rounded-2xl min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      style={{
        background: selected
          ? "oklch(0.72 0.19 195 / 0.15)"
          : "oklch(0.15 0 0 / 0.6)",
        border: selected
          ? "1.5px solid oklch(0.72 0.19 195 / 0.9)"
          : "1.5px solid oklch(0.25 0.04 260 / 0.35)",
        boxShadow: selected
          ? "0 0 16px oklch(0.72 0.19 195 / 0.35), inset 0 0 12px oklch(0.72 0.19 195 / 0.08)"
          : "none",
        backdropFilter: "blur(12px)",
      }}
    >
      <span className="text-2xl leading-none select-none">{mood.emoji}</span>
      <span
        className="font-mono text-[10px] uppercase tracking-wider leading-none"
        style={{
          color: selected ? "oklch(0.72 0.19 195)" : "oklch(0.55 0 0)",
        }}
      >
        {mood.label}
      </span>
    </motion.button>
  );
}

function TagChip({
  tag,
  active,
  onToggle,
}: {
  tag: NoteTag;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      data-ocid={`notes.tag.${tag}`}
      whileTap={{ scale: 0.9 }}
      animate={active ? { scale: 1.05 } : { scale: 1 }}
      transition={SPRING_BOUNCE}
      aria-pressed={active}
      className="px-3 py-1.5 rounded-full font-mono text-xs tracking-wide capitalize focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      style={{
        background: active
          ? "oklch(0.72 0.19 195 / 0.12)"
          : "oklch(0.15 0 0 / 0.5)",
        border: active
          ? "1px solid oklch(0.72 0.19 195 / 0.7)"
          : "1px solid oklch(0.25 0.04 260 / 0.3)",
        color: active ? "oklch(0.72 0.19 195)" : "oklch(0.5 0 0)",
        backdropFilter: "blur(8px)",
      }}
    >
      {tag}
    </motion.button>
  );
}

// ── Main Modal ─────────────────────────────────────────────────────────────

export function NotesCaptureModal() {
  const {
    isCapturing,
    captureSessionId,
    draftMood,
    draftTags,
    draftText,
    isSaving,
    closeCaptureModal,
    setDraftMood,
    toggleTag,
    setDraftText,
    setIsSaving,
    addNote,
  } = useNotesStore();

  const [noteExpanded, setNoteExpanded] = useState(false);
  const saveNote = useSaveWakeNote();

  const MAX_CHARS = 280;
  const canSave = draftMood !== null && !isSaving;

  const handleSave = async () => {
    if (!canSave || captureSessionId === null) return;
    setIsSaving(true);
    try {
      await saveNote.mutateAsync({
        sessionId: captureSessionId,
        moodRating: draftMood,
        tags: draftTags,
        text: draftText.trim() || undefined,
      });
      addNote({
        sessionId: captureSessionId,
        timestamp: BigInt(Date.now()),
        moodRating: draftMood,
        tags: draftTags,
        text: draftText.trim() || undefined,
      });
      closeCaptureModal();
      setNoteExpanded(false);
      toast.success("Saved to correlation engine ✓", {
        duration: 4000,
        style: {
          background: "oklch(0.12 0 0 / 0.95)",
          border: "1px solid oklch(0.72 0.19 195 / 0.4)",
          color: "oklch(0.95 0 0)",
          backdropFilter: "blur(16px)",
        },
      });
    } catch {
      setIsSaving(false);
      toast.error("Failed to save. Try again.");
    }
  };

  return (
    <AnimatePresence>
      {isCapturing && (
        // Backdrop
        <motion.div
          key="notes-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          style={{
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(8px)",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeCaptureModal();
              setNoteExpanded(false);
            }
          }}
          data-ocid="notes.dialog"
        >
          {/* Modal card */}
          <motion.div
            key="notes-card"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={SPRING_SNAPPY}
            aria-modal="true"
            aria-labelledby="notes-modal-title"
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden"
            style={{
              background: "oklch(0.1 0.02 245 / 0.92)",
              border: "1px solid oklch(0.25 0.04 260 / 0.4)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle (mobile) */}
            <div className="flex justify-center pt-3 pb-1 sm:hidden">
              <div
                className="w-10 h-1 rounded-full"
                style={{ background: "oklch(0.35 0 0)" }}
              />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between px-6 pt-4 pb-2">
              <div>
                <h2
                  id="notes-modal-title"
                  className="font-mono text-sm uppercase tracking-[0.18em] font-semibold"
                  style={{ color: "oklch(0.9 0 0)" }}
                >
                  HOW DID YOU REST?
                </h2>
                <p
                  className="font-body text-xs mt-0.5"
                  style={{ color: "oklch(0.48 0 0)" }}
                >
                  Quick capture — feed the correlation engine
                </p>
              </div>
              <motion.button
                type="button"
                onClick={() => {
                  closeCaptureModal();
                  setNoteExpanded(false);
                }}
                data-ocid="notes.close_button"
                whileTap={{ scale: 0.88 }}
                transition={SPRING_BOUNCE}
                aria-label="Close"
                className="w-8 h-8 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                style={{
                  background: "oklch(0.2 0 0 / 0.7)",
                  border: "1px solid oklch(0.28 0 0 / 0.5)",
                  color: "oklch(0.6 0 0)",
                }}
              >
                <span className="font-mono text-lg leading-none">&times;</span>
              </motion.button>
            </div>

            {/* Divider */}
            <div
              className="mx-6 mb-4"
              style={{ height: 1, background: "oklch(0.2 0.02 260 / 0.4)" }}
            />

            {/* Section 1 — Mood Picker */}
            <div className="px-6 mb-5">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.14em] mb-3"
                style={{ color: "oklch(0.45 0 0)" }}
              >
                Mood · Required
              </p>
              <div
                className="grid gap-2"
                style={{ gridTemplateColumns: "repeat(5, 1fr)" }}
                role="radiogroup"
                aria-label="Sleep quality mood"
                data-ocid="notes.mood_picker"
              >
                {MOODS.map((m) => (
                  <MoodChip
                    key={m.rating}
                    mood={m}
                    selected={draftMood === m.rating}
                    onSelect={() => setDraftMood(m.rating)}
                  />
                ))}
              </div>
            </div>

            {/* Section 2 — Tags */}
            <div className="px-6 mb-5">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.14em] mb-3"
                style={{ color: "oklch(0.45 0 0)" }}
              >
                Tags · Optional
              </p>
              <div
                className="flex flex-wrap gap-2"
                data-ocid="notes.tag_selector"
              >
                {ALL_TAGS.map((tag) => (
                  <TagChip
                    key={tag}
                    tag={tag}
                    active={draftTags.includes(tag)}
                    onToggle={() => toggleTag(tag)}
                  />
                ))}
              </div>
            </div>

            {/* Section 3 — Note (expandable) */}
            <div className="px-6 mb-5">
              <AnimatePresence initial={false}>
                {noteExpanded ? (
                  <motion.div
                    key="note-expanded"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={SPRING_SNAPPY}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="relative">
                      <textarea
                        value={draftText}
                        onChange={(e) =>
                          setDraftText(e.target.value.slice(0, MAX_CHARS))
                        }
                        placeholder="Optional note… (max 280 chars)"
                        rows={3}
                        maxLength={MAX_CHARS}
                        data-ocid="notes.textarea"
                        className="w-full resize-none rounded-xl px-3 py-3 pb-7 font-mono text-sm focus:outline-none focus-visible:ring-1"
                        style={{
                          background: "oklch(0.12 0 0 / 0.7)",
                          border: "1px solid oklch(0.25 0.04 260 / 0.35)",
                          color: "oklch(0.88 0 0)",
                          backdropFilter: "blur(8px)",
                          caretColor: "oklch(0.72 0.19 195)",
                        }}
                      />
                      <span
                        className="absolute bottom-2.5 right-3 font-mono text-[10px] pointer-events-none"
                        style={{ color: "oklch(0.38 0 0)" }}
                      >
                        {draftText.length} / {MAX_CHARS}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.button
                    key="note-collapsed"
                    type="button"
                    onClick={() => setNoteExpanded(true)}
                    data-ocid="notes.expand_note_button"
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_BOUNCE}
                    className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    style={{ color: "oklch(0.42 0 0)" }}
                  >
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center text-xs"
                      style={{
                        border: "1px solid oklch(0.3 0 0)",
                        color: "oklch(0.42 0 0)",
                      }}
                    >
                      +
                    </span>
                    Add note
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Save Button */}
            <div className="px-6 pb-6">
              <motion.button
                type="button"
                onClick={handleSave}
                disabled={!canSave}
                data-ocid="notes.submit_button"
                whileTap={canSave ? { scale: 0.96 } : {}}
                transition={SPRING_BOUNCE}
                className="w-full py-3.5 rounded-2xl font-mono text-sm font-bold uppercase tracking-[0.16em] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                style={{
                  background: canSave
                    ? "oklch(0.68 0.21 40)"
                    : "oklch(0.25 0 0 / 0.6)",
                  color: canSave ? "oklch(0.98 0 0)" : "oklch(0.4 0 0)",
                  boxShadow: canSave
                    ? "0 0 24px oklch(0.68 0.21 40 / 0.35)"
                    : "none",
                  cursor: canSave ? "pointer" : "not-allowed",
                  border: "none",
                }}
              >
                {isSaving ? "SAVING…" : "SAVE & CLOSE"}
              </motion.button>
              {!draftMood && (
                <p
                  className="text-center font-mono text-[10px] mt-2"
                  style={{ color: "oklch(0.4 0 0)" }}
                >
                  Select a mood to enable save
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
