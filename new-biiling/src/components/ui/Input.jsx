import React from 'react';
import clsx from 'clsx';

const Input = ({ label, error, className, ...props }) => {
    return (
        <div className={clsx('flex flex-col gap-sm', className)}>
            {label && <label className="text-sm font-medium text-slate-300">{label}</label>}
            <input
                className={clsx(
                    'bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-none transition-colors',
                    error && 'border-red-500 focus:border-red-500'
                )}
                {...props}
            />
            {error && <span className="text-xs text-red-400">{error}</span>}
        </div>
    );
};

export default Input;
