import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsRepository } from '../services/api/postsRepository';
import { CreatePostPayload } from '../types';
import toast from 'react-hot-toast';

export const useCreatePostMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newPost: CreatePostPayload) => postsRepository.create(newPost),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            toast.success('Post created successfully');
        },
        onError: () => {
            toast.error('Failed to create post');
        },
    });
};
