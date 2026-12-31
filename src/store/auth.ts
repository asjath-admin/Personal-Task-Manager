import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
interface Auth {
  token: string | null;
  login: () => void;
  logout: () => void;
}
export const useAuth = create<Auth>()(
  persist(
    (set) => ({
      token: null,
      login: () => set({ token: `demo-${crypto.randomUUID()}` }),
      logout: () => set({ token: null }),
    }),
    {
      name: "task-demo-auth",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
