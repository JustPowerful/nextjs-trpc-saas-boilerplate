import { create } from "zustand";

interface CartState {
  isOpen: boolean;
  toggleCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  isOpen: false,
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
}));
