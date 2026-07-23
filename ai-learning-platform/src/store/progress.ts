import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  completedChapters: string[];
  markChapterCompleted: (chapterId: string) => void;
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      completedChapters: [],
      markChapterCompleted: (chapterId) =>
        set((state) => ({
          completedChapters: state.completedChapters.includes(chapterId)
            ? state.completedChapters
            : [...state.completedChapters, chapterId],
        })),
      resetProgress: () => set({ completedChapters: [] }),
    }),
    {
      name: 'ai-learning-progress',
    }
  )
);
