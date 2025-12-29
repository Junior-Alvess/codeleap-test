import axios from '../axios';
import { API_ENDPOINTS } from '@/constants/api';
import type {
    Post,
    PaginatedResponse,
    CreatePostPayload,
    UpdatePostPayload
} from '@/types';

export const postsRepository = {
    getAll: async (
        url: string = API_ENDPOINTS.POSTS
    ): Promise<PaginatedResponse<Post>> => {
        const { data } = await axios.get<PaginatedResponse<Post>>(url);
        return data;
    },

    create: async (
        postData: CreatePostPayload
    ): Promise<Post> => {
        const { data } = await axios.post<Post>(
            API_ENDPOINTS.POSTS,
            postData
        );
        return data;
    },

    update: async (
        id: number,
        postData: UpdatePostPayload
    ): Promise<Post> => {
        const { data } = await axios.patch<Post>(
            `${API_ENDPOINTS.POSTS}${id}/`,
            postData
        );
        return data;
    },

    delete: async (id: number): Promise<void> => {
        await axios.delete(`${API_ENDPOINTS.POSTS}${id}/`);
    }
};
