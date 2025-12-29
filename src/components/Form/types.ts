import { FormEvent, FormHTMLAttributes, ReactNode } from "react";

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void;
    title: string;
    children: ReactNode;
}