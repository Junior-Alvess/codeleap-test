import { FormEvent } from "react";

export interface EditPostModalProps {
    isOpen: boolean;
    title: string;
    content: string;
    setTitle: (value: string) => void;
    setContent: (value: string) => void;
    onCancel: () => void;
    onSubmit: (e: FormEvent) => void;
}