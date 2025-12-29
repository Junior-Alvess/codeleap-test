import { useInfiniteQuery } from '@tanstack/react-query';
import { postsRepository } from '../services/api/postsRepository';
import type { PaginatedResponse, Post } from '@/types';

export const usePostsInfinite = () => {
    return useInfiniteQuery<PaginatedResponse<Post>, Error>({
        queryKey: ['posts'],
        queryFn: ({ pageParam }) => postsRepository.getAll(pageParam as string | undefined),
        getNextPageParam: (lastPage) => lastPage.next || undefined,
        initialPageParam: undefined,
    });
};
