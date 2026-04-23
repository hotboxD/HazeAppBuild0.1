import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type JournalEntry = {
  id: string;
  strainId: string;
  rating: number;
  note: string;
  createdAt: number;
  liked: boolean;
  wouldRepeat: boolean;
  mood: string[];
};

type JournalState = {
  entries: JournalEntry[];
  watchlist: string[];
  likedReviewIds: string[];
  addEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  removeEntry: (id: string) => void;
  toggleWatchlist: (strainId: string) => void;
  toggleLikedReview: (reviewId: string) => void;
  isInWatchlist: (strainId: string) => boolean;
  hasLoggedStrain: (strainId: string) => boolean;
};

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      entries: [],
      watchlist: [],
      likedReviewIds: [],
      addEntry: (entry) =>
        set((state) => ({
          entries: [
            {
              ...entry,
              id: `j-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              createdAt: Date.now(),
            },
            ...state.entries,
          ],
        })),
      removeEntry: (id) =>
        set((state) => ({ entries: state.entries.filter((e) => e.id !== id) })),
      toggleWatchlist: (strainId) =>
        set((state) => ({
          watchlist: state.watchlist.includes(strainId)
            ? state.watchlist.filter((id) => id !== strainId)
            : [strainId, ...state.watchlist],
        })),
      toggleLikedReview: (reviewId) =>
        set((state) => ({
          likedReviewIds: state.likedReviewIds.includes(reviewId)
            ? state.likedReviewIds.filter((id) => id !== reviewId)
            : [reviewId, ...state.likedReviewIds],
        })),
      isInWatchlist: (strainId) => get().watchlist.includes(strainId),
      hasLoggedStrain: (strainId) => get().entries.some((e) => e.strainId === strainId),
    }),
    {
      name: 'haze-journal-v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
