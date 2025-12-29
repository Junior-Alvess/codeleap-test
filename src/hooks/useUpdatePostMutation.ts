import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsRepository } from '../services/api/postsRepository';
import { UpdatePostPayload } from '../types';
import toast from 'react-hot-toast';

export const useUpdatePostMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: UpdatePostPayload }) =>
            postsRepository.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            toast.success('Post updated successfully');
        },
        onError: () => {
            toast.error('Failed to update post');
        },
    });
};
