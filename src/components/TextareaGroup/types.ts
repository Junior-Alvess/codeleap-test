import { ChangeEvent, TextareaHTMLAttributes } from "react";

export interface TextareaGroupProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
    label?: string;
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    isRequired?: boolean;
}   