import { cn } from '../../lib/utils';
import { InputGroupProps } from './types';

const InputGroup = ({
    type = 'text',
    defaultValue,
    value,
    label,
    onChange,
    placeholder,
    isRequired = false,
    className = '',
    ...props
}: InputGroupProps) => {
    return (
        <div className={cn('flex flex-col gap-2', className)}>
            {label && (
                <label className="text-sm md:text-base font-normal text-primary-foreground">
                    {label}
                </label>
            )}
            <input
                type={type}
                placeholder={placeholder}
                defaultValue={defaultValue}
                value={value}
                required={isRequired}
                onChange={onChange}
                className="px-3 py-2 text-sm border border-muted rounded-lg outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all"
                {...props}
            />
        </div>
    );
};

export default InputGroup;
