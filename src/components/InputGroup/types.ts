import { ChangeEvent, InputHTMLAttributes } from "react";

export interface InputGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    isRequired?: boolean;
}   