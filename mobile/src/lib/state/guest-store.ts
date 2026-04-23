import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

type GuestStore = {
  isGuest: boolean;
  setGuest: (value: boolean) => void;
};

export const useGuestStore = create<GuestStore>()(
  persist(
    (set) => ({
      isGuest: false,
      setGuest: (value) => set({ isGuest: value }),
    }),
    { name: 'guest-mode', storage: createJSONStorage(() => AsyncStorage) }
  )
);
