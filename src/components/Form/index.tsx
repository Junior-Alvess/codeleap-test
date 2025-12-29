import { cn } from '../../lib/utils';
import { FormProps } from './types';

const Form = ({ onSubmit, title, children, className = '', ...props }: FormProps) => (
    <form
        onSubmit={onSubmit}
        className={cn(
            'bg-primary border border-muted rounded-2xl p-4 md:p-6',
            'flex flex-col gap-4 md:gap-6',
            className
        )}
        {...props}
    >
        <strong className="text-lg md:text-[22px] font-bold text-primary-foreground">
            {title}
        </strong>
        {children}
    </form>
);

export default Form;
