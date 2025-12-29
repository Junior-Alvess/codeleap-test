import { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    isDisabled?: boolean;
    isLoading?: boolean;
    variant?: 'primary' | 'destructive' | 'outline';
    text: ReactNode;
}