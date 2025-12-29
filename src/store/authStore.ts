import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { TEST_USERNAME, TEST_USERNAME_2 } from '@/constants/auth';
import { AuthState } from './types';

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            isLoggedIn: false,
            isLoading: false,
            user: null,

            signUp: (username: string) => {
                set({ isLoading: true });

                setTimeout(() => {
                    // TODO: Replace with real authentication
                    if (username !== TEST_USERNAME && username !== TEST_USERNAME_2) {
                        toast.error('Oops! Something went wrong. Please check the username and try again.');
                        set({ isLoggedIn: false, isLoading: false, user: null });
                        return;
                    }

                    toast.success(`Hi ${username}, welcome to CodeLeap network!`);
                    set({ isLoggedIn: true, isLoading: false, user: username });
                }, 1000);
            },

            logout: () => {
                set({ isLoggedIn: false, isLoading: false, user: null });
            },
        }),
        {
            name: 'auth-storage',
        }
    )
);
