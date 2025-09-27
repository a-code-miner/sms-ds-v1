// components/ui/Input.jsx
import { forwardRef } from 'react'

const Input = forwardRef(({
    label,
    error,
    helperText,
    className = '',
    type = 'text',
    icon,
    width = 'w-full', // tailwind width class, default to full width
    style,
    ...props
}, ref) => {
    return (
        <div className={`${width}`} style={style}>
            {label && (
                <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {label}
                    {props.required && <span className="text-red-500 mr-1">*</span>}
                </label>
            )}

            <div className="">
                {icon && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200">
                        <span className="text-lg">{icon}</span>
                    </div>
                )}

                <input
                    ref={ref}
                    type={type}
                    className={`
                        block rounded-lg border-2 shadow-sm transition-all duration-200
                        ${icon ? 'pl-10 pr-4' : 'px-4'} py-3 text-base
                        bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                        placeholder-gray-400 dark:placeholder-gray-500
                        focus:outline-none focus:ring-0
                        ${error
                            ? 'border-red-300 focus:border-red-500 bg-red-50 dark:bg-red-950/20'
                            : 'border-gray-200 dark:border-gray-700 focus:border-blue-500 hover:border-gray-300 dark:hover:border-gray-600'
                        }
                        group-focus-within:shadow-md
                        ${props.disabled ? 'bg-gray-50 dark:bg-gray-800 cursor-not-allowed opacity-60' : ''}
                        ${width}
                        ${className}
                    `}
                    style={style}
                    {...props}
                />

                {/* Focus ring effect */}
                <div className={`absolute inset-0 rounded-lg pointer-events-none transition-all duration-200 ${error
                    ? 'ring-0'
                    : 'ring-0 group-focus-within:ring-2 group-focus-within:ring-blue-500/20'
                    }`} />
            </div>

            {(error || helperText) && (
                <div className="mt-2 flex items-start gap-1">
                    {error && (
                        <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    )}
                    <p className={`text-sm ${error ? 'text-red-600 font-medium' : 'text-gray-500 dark:text-gray-400'}`}>
                        {error || helperText}
                    </p>
                </div>
            )}
        </div>
    )
})

Input.displayName = 'Input'

export default Input