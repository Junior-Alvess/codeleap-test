import { cn } from '@/lib/utils';
import { TextareaGroupProps } from './types';

const TextareaGroup = ({
    label,
    defaultValue,
    value,
    onChange,
    placeholder,
    isRequired,
    className = '',
    ...props
}: TextareaGroupProps) => {
    return (
        <div className={cn('flex flex-col gap-2', className)}>
            {label && (
                <label className="text-sm font-normal text-primary-foreground">
                    {label}
                </label>
            )}
            <textarea
                placeholder={placeholder}
                defaultValue={defaultValue}
                value={value}
                required={isRequired}
                onChange={onChange}
                rows={3}
                className="px-3 py-2 text-sm border border-muted rounded-lg outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all resize-none"
                {...props}
            />
        </div>
    );
};

export default TextareaGroup;
