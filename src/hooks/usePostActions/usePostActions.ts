import { useState, FormEvent } from 'react';
import { UsePostActionsProps } from './types';
import { useUpdatePostMutation } from '../useUpdatePostMutation';
import { useDeletePostMutation } from '../useDeletePostMutation';

export const usePostActions = ({ postId, initialTitle, initialContent }: UsePostActionsProps) => {
    const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [editTitle, setEditTitle] = useState<string>('');
    const [editContent, setEditContent] = useState<string>('');

    const { mutateAsync: updatePost } = useUpdatePostMutation();
    const { mutateAsync: deletePost, isPending: isDeleting } = useDeletePostMutation();

    const openEditModal = () => {
        setEditTitle(initialTitle);
        setEditContent(initialContent);
        setIsEditModalOpen(true);
    };

    const closeEditModal = () => {
        setIsEditModalOpen(false);
        setEditTitle('');
        setEditContent('');
    };

    const handleEdit = async (e: FormEvent) => {
        e.preventDefault();

        if (editTitle === initialTitle && editContent === initialContent) {
            closeEditModal();
            return;
        }

        try {
            await updatePost({
                id: postId,
                data: {
                    title: editTitle || initialTitle,
                    content: editContent || initialContent,
                }
            });
            closeEditModal();
        } catch (err) {
            closeEditModal();
        }
    };

    const handleDelete = async (e?: FormEvent) => {
        if (e) e.preventDefault();
        try {
            await deletePost(postId);
            setIsDeleteModalOpen(false);
        } catch (err) {
            setIsDeleteModalOpen(false);
        }
    };

    return {
        isEditModalOpen,
        isDeleteModalOpen,
        editTitle,
        editContent,
        isDeleting,
        setEditTitle,
        setEditContent,
        openEditModal,
        closeEditModal,
        openDeleteModal: () => setIsDeleteModalOpen(true),
        closeDeleteModal: () => setIsDeleteModalOpen(false),
        handleEdit,
        handleDelete,
    };
};
