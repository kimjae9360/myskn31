import { create } from 'zustand';

interface PlaygroundState {
  isOpen: boolean;
  code: string;
  setIsOpen: (isOpen: boolean) => void;
  setCode: (code: string) => void;
  openWithCode: (code: string) => void;
}

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
  isOpen: false,
  code: '',
  setIsOpen: (isOpen) => set({ isOpen }),
  setCode: (code) => set({ code }),
  openWithCode: (code) => set({ code, isOpen: true }),
}));
