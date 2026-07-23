import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GameState {
  hearts: number;
  maxHearts: number;
  xp: number;
  streak: number;
  gems: number;
  decreaseHeart: () => void;
  addXp: (amount: number) => void;
  addGems: (amount: number) => void;
  refillHearts: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      hearts: 5,
      maxHearts: 5,
      xp: 0,
      streak: 1,
      gems: 500,
      decreaseHeart: () => set((state) => ({ hearts: Math.max(0, state.hearts - 1) })),
      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
      addGems: (amount) => set((state) => ({ gems: state.gems + amount })),
      refillHearts: () => set((state) => ({ hearts: state.maxHearts, gems: Math.max(0, state.gems - 100) })), // Refill costs 100 gems
    }),
    {
      name: 'codelingo-game-storage',
    }
  )
);
