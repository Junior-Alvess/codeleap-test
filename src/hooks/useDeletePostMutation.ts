import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsRepository } from '../services/api/postsRepository';
import toast from 'react-hot-toast';

export const useDeletePostMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => postsRepository.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            toast.success('Post deleted successfully');
        },
        onError: () => {
            toast.error('Failed to delete post');
        },
    });
};
