import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import { storage } from '@/lib/storage';

/**
 * MMKV storage adapter for Zustand persistence.
 */
const mmkvStorage: StateStorage = {
  getItem: (name) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name, value) => {
    storage.set(name, value);
  },
  removeItem: (name) => {
    storage.delete(name);
  },
};

/**
 * App-wide state store.
 * Add your global state here. This persists to MMKV automatically.
 */
interface AppState {
  // Example state
  onboardingComplete: boolean;
  setOnboardingComplete: (complete: boolean) => void;

  // Add more state as needed
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      onboardingComplete: false,
      setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),
    }),
    {
      name: 'app-store',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
