interface Post {
    id: number;
    username: string;
    created_datetime: string;
    title: string;
    content: string;
}

interface User {
    username: string;
}

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

interface ApiError {
    detail: string;
    [key: string]: any;
}

interface CreatePostPayload {
    username: string;
    title: string;
    content: string;
}

interface UpdatePostPayload {
    title: string;
    content: string;
}

export type { Post, User, PaginatedResponse, ApiError, CreatePostPayload, UpdatePostPayload };