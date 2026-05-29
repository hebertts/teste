import { create } from 'zustand';

interface AccessibilityState {
  fontScale: number;
  highContrast: boolean;
  simplifiedMode: boolean;
  increaseFont: () => void;
  decreaseFont: () => void;
  toggleContrast: () => void;
  toggleSimplifiedMode: () => void;
}

export const useAccessibilityStore = create<AccessibilityState>((set) => ({
  fontScale: 1,
  highContrast: false,
  simplifiedMode: false,

  increaseFont: () =>
    set((state) => ({
      fontScale: Math.min(state.fontScale + 0.1, 1.4),
    })),

  decreaseFont: () =>
    set((state) => ({
      fontScale: Math.max(state.fontScale - 0.1, 0.9),
    })),

  toggleContrast: () =>
    set((state) => ({ highContrast: !state.highContrast })),

  toggleSimplifiedMode: () =>
    set((state) => ({ simplifiedMode: !state.simplifiedMode })),
}));