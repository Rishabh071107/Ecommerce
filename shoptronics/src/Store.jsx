import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const UserStore = create(
  persist(
    (set, get) => ({
      userData: null,
      isLoggedIn: false,

      
      setUserData: (data) => set({ userData: data }),

      login: (name, pass) => {
        const storedData = get().userData;
        if (storedData && storedData.name === name && storedData.pass === pass) {
          set({ isLoggedIn: true });
          return true;
        } else {
          set({ isLoggedIn: false });
          return false;
        }
      },

     
      logout: () => set({ isLoggedIn: false }),
    }),
    {
      name: 'user-storage', 
    }
  )
);

export default UserStore;
