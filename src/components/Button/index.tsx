import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { cn } from '../../lib/utils';
import { ButtonProps } from './types';

const Button = ({
    type = 'button',
    isDisabled = false,
    onClick,
    className = '',
    isLoading = false,
    variant = 'primary',
    text,
    ...props
}: ButtonProps) => {
    return (
        <button
            type={type}
            disabled={isDisabled || isLoading}
            onClick={onClick}
            className={cn(
                'w-fit px-[30px] py-[7px]',
                'font-medium text-sm  md:text-base rounded-lg cursor-pointer',
                'flex items-center justify-center gap-2',
                'transition-all duration-300',
                'disabled:cursor-not-allowed disabled:bg-muted',
                variant === 'primary' && 'bg-secondary text-primary hover:brightness-90',
                variant === 'destructive' && 'bg-destructive text-destructive-foreground hover:brightness-90',
                variant === 'outline' && 'border-1 border-muted bg-transparent text-muted-foreground hover:bg-muted/10',
                className
            )}
            {...props}
        >
            {text}
            {isLoading && <AiOutlineLoading3Quarters className="animate-spin text-lg" />}
        </button>
    );
};

export default Button;
