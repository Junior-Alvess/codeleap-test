import { CreatePostPayload, Post, UpdatePostPayload } from "@/types";

interface AuthState {
    isLoggedIn: boolean;
    isLoading: boolean;
    user: string | null;
    signUp: (username: string) => void;
    logout: () => void;
}

interface PostsState {
    posts: Post[];
    isLoading: boolean;
    nextPageUrl: string | null;
    fetchPosts: (url?: string, append?: boolean) => Promise<void>;
    createPost: (postData: CreatePostPayload) => Promise<void>;
    updatePost: (id: number, postData: UpdatePostPayload) => Promise<void>;
    deletePost: (id: number) => Promise<void>;
}

export type { AuthState, PostsState };
