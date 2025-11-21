import React from 'react';
import clsx from 'clsx';

const Button = ({
    children,
    variant = 'primary',
    className,
    icon: Icon,
    ...props
}) => {
    const variants = {
        primary: 'btn-primary',
        ghost: 'btn-ghost',
        danger: 'bg-red-500 text-white hover:bg-red-600',
        outline: 'border border-slate-600 text-slate-300 hover:bg-slate-800'
    };

    return (
        <button
            className={clsx('btn', variants[variant], className)}
            {...props}
        >
            {Icon && <Icon size={18} />}
            {children}
        </button>
    );
};

export default Button;
