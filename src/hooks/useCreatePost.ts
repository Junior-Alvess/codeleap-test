import { useState, FormEvent } from 'react';
import { useAuthStore } from '../store/authStore';
import type { CreatePostPayload } from '@/types';
import { useCreatePostMutation } from './useCreatePostMutation';

export const useCreatePost = () => {
    const [title, setTitle] = useState<string>('');
    const [content, setContent] = useState<string>('');

    const { mutateAsync: createPost, isPending: isCreating } = useCreatePostMutation();
    const user = useAuthStore(state => state.user);

    const handleCreatePost = async (e: FormEvent) => {
        e.preventDefault();

        if (user) {
            try {
                const payload: CreatePostPayload = { username: user, title, content };
                await createPost(payload);
                setTitle('');
                setContent('');
            } catch (error) {
                console.error(error);
            }
        }
    };

    const isValid = !!(title.trim() && content.trim());

    return {
        title,
        setTitle,
        content,
        setContent,
        isCreating,
        handleCreatePost,
        isValid,
    };
};
