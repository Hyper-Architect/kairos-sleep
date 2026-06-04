import type { MoodRating, NoteTag, WakeNote } from "@/types/sleep";
import { create } from "zustand";

interface NotesState {
  notes: WakeNote[];
  isCapturing: boolean;
  captureSessionId: bigint | null;
  draftMood: MoodRating | null;
  draftTags: NoteTag[];
  draftText: string;
  isSaving: boolean;
}

interface NotesActions {
  openCaptureModal: (sessionId: bigint) => void;
  closeCaptureModal: () => void;
  setDraftMood: (mood: MoodRating) => void;
  toggleTag: (tag: NoteTag) => void;
  setDraftText: (text: string) => void;
  setNotes: (notes: WakeNote[]) => void;
  setIsSaving: (saving: boolean) => void;
  addNote: (note: WakeNote) => void;
}

export const useNotesStore = create<NotesState & NotesActions>((set) => ({
  notes: [],
  isCapturing: false,
  captureSessionId: null,
  draftMood: null,
  draftTags: [],
  draftText: "",
  isSaving: false,

  openCaptureModal: (sessionId) =>
    set({
      isCapturing: true,
      captureSessionId: sessionId,
      draftMood: null,
      draftTags: [],
      draftText: "",
    }),

  closeCaptureModal: () =>
    set({
      isCapturing: false,
      captureSessionId: null,
      draftMood: null,
      draftTags: [],
      draftText: "",
      isSaving: false,
    }),

  setDraftMood: (mood) => set({ draftMood: mood }),

  toggleTag: (tag) =>
    set((state) => ({
      draftTags: state.draftTags.includes(tag)
        ? state.draftTags.filter((t) => t !== tag)
        : [...state.draftTags, tag],
    })),

  setDraftText: (text) => set({ draftText: text }),

  setNotes: (notes) => set({ notes }),

  setIsSaving: (saving) => set({ isSaving: saving }),

  addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
}));
