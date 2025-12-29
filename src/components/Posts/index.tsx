import { useMemo } from 'react';
import { useCreatePost } from '../../hooks/useCreatePost';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll/useInfiniteScroll';
import { usePostsInfinite } from '../../hooks/usePosts';
import Button from '../Button';
import EmptyState from '../EmptyState';
import Form from '../Form';
import InputGroup from '../InputGroup';
import TextareaGroup from '../TextareaGroup';
import Post from './Post';

const Posts = () => {
    const {
        data,
        isLoading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = usePostsInfinite();

    const posts = useMemo(() => {
        return data?.pages.flatMap((page) => page.results) || [];
    }, [data]);

    const {
        title,
        setTitle,
        content,
        setContent,
        isCreating,
        handleCreatePost,
        isValid,
    } = useCreatePost();

    const ref = useInfiniteScroll({
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    });

    return (
        <div className="flex flex-col gap-4 md:gap-6 p-4 md:p-6">
            <Form title="What's on your mind?" onSubmit={handleCreatePost}>
                <InputGroup
                    label="Title"
                    placeholder="Hello world"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <TextareaGroup
                    label="Content"
                    placeholder="Content here"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <Button
                    type="submit"
                    text="Create"
                    isDisabled={!isValid}
                    isLoading={isCreating}
                    className="self-end font-bold"
                />
            </Form>

            {posts.map((post) => (
                <Post
                    key={post.id}
                    id={post.id}
                    user={post.username}
                    title={post.title}
                    content={post.content}
                    dateTime={post.created_datetime}
                />
            ))}

            {(isLoading || isFetchingNextPage) && (
                <>
                    <Post isLoading />
                    <Post isLoading />
                    <Post isLoading />
                </>
            )}

            {posts.length === 0 && !isLoading && <EmptyState />}

            <div ref={ref} className="h-4 w-full" />
        </div>
    );
};

export default Posts;
