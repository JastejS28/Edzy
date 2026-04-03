import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

interface CartState {
  selectedStudentId: string | null;
  items: CartItem[];
  addItem: (studentId: string, item: CartItem) => { ok: boolean; message?: string };
  updateQuantity: (snackId: string, quantity: number) => void;
  removeItem: (snackId: string) => void;
  setSelectedStudentId: (studentId: string | null) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      selectedStudentId: null,
      items: [],
      addItem: (studentId, item) => {
        const { selectedStudentId, items } = get();

        if (selectedStudentId && selectedStudentId !== studentId) {
          return {
            ok: false,
            message: "Cart already has items for another student. Complete or clear cart first.",
          };
        }

        const existing = items.find((entry) => entry.snackId === item.snackId);

        if (existing) {
          const updatedItems = items.map((entry) =>
            entry.snackId === item.snackId
              ? { ...entry, quantity: Math.min(5, entry.quantity + item.quantity) }
              : entry,
          );

          set({ items: updatedItems, selectedStudentId: studentId });
          return { ok: true };
        }

        set({ items: [...items, item], selectedStudentId: studentId });
        return { ok: true };
      },
      updateQuantity: (snackId, quantity) => {
        const safeQuantity = Math.max(1, Math.min(5, quantity));
        set((state) => ({
          items: state.items.map((item) =>
            item.snackId === snackId ? { ...item, quantity: safeQuantity } : item,
          ),
        }));
      },
      removeItem: (snackId) => {
        const nextItems = get().items.filter((item) => item.snackId !== snackId);
        set({
          items: nextItems,
          selectedStudentId: get().selectedStudentId,
        });
      },
      setSelectedStudentId: (studentId) => {
        set({ selectedStudentId: studentId });
      },
      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "canteen_cart_v1",
      partialize: (state) => ({
        selectedStudentId: state.selectedStudentId,
        items: state.items,
      }),
    },
  ),
);

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
