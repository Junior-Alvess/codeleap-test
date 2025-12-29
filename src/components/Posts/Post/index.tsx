import { BiEdit } from 'react-icons/bi';
import { MdDeleteForever } from 'react-icons/md';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useAuthStore } from '../../../store/authStore';
import getTimeDifference from '../../../utils/getTimeDifference';
import DeleteConfirmationModal from '../../DeleteConfirmationModal';
import EditPostModal from '../../EditPostModal';
import { PostProps } from '../types';
import { usePostActions } from '@/hooks/usePostActions/usePostActions';
import { useBreakpoint } from '@/hooks/useBreakpoint';

const Post = ({ user, id, title, content, dateTime, isLoading = false }: PostProps) => {
    const isDesktop = useBreakpoint('md')

    const currentUser = useAuthStore(state => state.user);
    const isOwner = user === currentUser;

    const safeId = id ?? 0;
    const safeTitle = title ?? '';
    const safeContent = content ?? '';

    const {
        isEditModalOpen,
        isDeleteModalOpen,
        editTitle,
        editContent,
        isDeleting,
        setEditTitle,
        setEditContent,
        openEditModal,
        closeEditModal,
        openDeleteModal,
        closeDeleteModal,
        handleEdit,
        handleDelete,
    } = usePostActions({ postId: safeId, initialTitle: safeTitle, initialContent: safeContent });

    const targetDate = dateTime ? new Date(dateTime) : new Date();

    return (
        <article className="bg-primary border border-muted rounded-2xl overflow-hidden">
            <header className="bg-secondary text-primary p-4 md:p-6 flex justify-between items-start md:items-center gap-2">
                <h2 className="text-base md:text-[22px] font-bold">
                    {isLoading ? <Skeleton width={200} /> : title}
                </h2>
                {isOwner && !isLoading && (
                    <div className="flex gap-1 md:gap-4">
                        <button
                            onClick={openDeleteModal}
                            className="hover:scale-110 transition-transform"
                            aria-label="Delete post"
                        >
                            <MdDeleteForever size={isDesktop ? 30 : 20} cursor="pointer" />
                        </button>
                        <button
                            onClick={openEditModal}
                            className="hover:scale-110 transition-transform"
                            aria-label="Edit post"
                        >
                            <BiEdit size={isDesktop ? 30 : 20} cursor="pointer" />
                        </button>
                    </div>
                )}
            </header>

            <div className="px-4 py-4 md:px-6 md:py-6 flex flex-col gap-2 md:gap-4">
                {user && (
                    <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
                        <strong className="text-base md:text-lg">
                            {isLoading ? <Skeleton width={100} /> : `@${user}`}
                        </strong>
                        <span className="text-base md:text-base">
                            {isLoading ? <Skeleton width={80} /> : getTimeDifference(targetDate)}
                        </span>
                    </div>
                )}

                <div className="text-base md:text-lg text-primary-foreground whitespace-pre-wrap">
                    {isLoading ? (
                        <Skeleton count={3} />
                    ) : (
                        content
                    )}
                </div>
            </div>

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onCancel={closeDeleteModal}
                onConfirm={handleDelete}
                isLoading={isDeleting}
            />

            <EditPostModal
                isOpen={isEditModalOpen}
                title={editTitle}
                content={editContent}
                setTitle={setEditTitle}
                setContent={setEditContent}
                onCancel={closeEditModal}
                onSubmit={handleEdit}
            />
        </article>
    );
};

export default Post;
