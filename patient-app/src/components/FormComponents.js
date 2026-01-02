import React from 'react';

/**
 * Reusable Input Field Component
 * Follows accessibility and UX best practices
 */
export const InputField = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    error,
    required = false,
    placeholder = '',
    disabled = false,
    pattern = '',
    minLength = '',
    maxLength = '',
    autoComplete = '',
    helperText = '',
    icon = null
}) => {
    return (
        <div className="mb-4">
            <label 
                htmlFor={name} 
                className="block text-sm font-medium text-gray-700 mb-2"
            >
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            
            <div className="relative">
                {icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        {icon}
                    </div>
                )}
                
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                    placeholder={placeholder}
                    pattern={pattern}
                    minLength={minLength}
                    maxLength={maxLength}
                    autoComplete={autoComplete}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? `${name}-error` : helperText ? `${name}-helper` : undefined}
                    className={`
                        w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors
                        ${icon ? 'pl-10' : ''}
                        ${error 
                            ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                            : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                        }
                        ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
                    `}
                />
            </div>
            
            {helperText && !error && (
                <p id={`${name}-helper`} className="mt-1 text-sm text-gray-500">
                    {helperText}
                </p>
            )}
            
            {error && (
                <p id={`${name}-error`} className="mt-1 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

/**
 * Reusable Select Field Component
 */
export const SelectField = ({
    label,
    name,
    value,
    onChange,
    options,
    error,
    required = false,
    disabled = false,
    helperText = ''
}) => {
    return (
        <div className="mb-4">
            <label 
                htmlFor={name} 
                className="block text-sm font-medium text-gray-700 mb-2"
            >
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            
            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${name}-error` : helperText ? `${name}-helper` : undefined}
                className={`
                    w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors
                    ${error 
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                    }
                    ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
                `}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            
            {helperText && !error && (
                <p id={`${name}-helper`} className="mt-1 text-sm text-gray-500">
                    {helperText}
                </p>
            )}
            
            {error && (
                <p id={`${name}-error`} className="mt-1 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

/**
 * Reusable Checkbox Component
 */
export const CheckboxField = ({
    label,
    name,
    checked,
    onChange,
    error,
    required = false,
    disabled = false,
    helperText = ''
}) => {
    return (
        <div className="mb-4">
            <div className="flex items-start">
                <div className="flex items-center h-5">
                    <input
                        id={name}
                        name={name}
                        type="checkbox"
                        checked={checked}
                        onChange={onChange}
                        required={required}
                        disabled={disabled}
                        aria-invalid={error ? 'true' : 'false'}
                        aria-describedby={error ? `${name}-error` : helperText ? `${name}-helper` : undefined}
                        className={`
                            w-4 h-4 border-gray-300 rounded focus:ring-2 focus:ring-offset-0
                            ${error ? 'text-red-600 focus:ring-red-500' : 'text-blue-600 focus:ring-blue-500'}
                            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                        `}
                    />
                </div>
                <div className="ml-3 text-sm">
                    <label htmlFor={name} className={`font-medium ${disabled ? 'text-gray-400' : 'text-gray-700'}`}>
                        {label} {required && <span className="text-red-500">*</span>}
                    </label>
                    
                    {helperText && !error && (
                        <p id={`${name}-helper`} className="text-gray-500">
                            {helperText}
                        </p>
                    )}
                </div>
            </div>
            
            {error && (
                <p id={`${name}-error`} className="mt-1 ml-7 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

/**
 * Reusable Textarea Component
 */
export const TextareaField = ({
    label,
    name,
    value,
    onChange,
    error,
    required = false,
    placeholder = '',
    disabled = false,
    rows = 4,
    maxLength = '',
    helperText = ''
}) => {
    return (
        <div className="mb-4">
            <label 
                htmlFor={name} 
                className="block text-sm font-medium text-gray-700 mb-2"
            >
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            
            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                placeholder={placeholder}
                rows={rows}
                maxLength={maxLength}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${name}-error` : helperText ? `${name}-helper` : undefined}
                className={`
                    w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors resize-none
                    ${error 
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                    }
                    ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
                `}
            />
            
            {maxLength && (
                <div className="flex justify-between items-center mt-1">
                    <div>
                        {helperText && !error && (
                            <p id={`${name}-helper`} className="text-sm text-gray-500">
                                {helperText}
                            </p>
                        )}
                    </div>
                    <p className="text-sm text-gray-400">
                        {value.length} / {maxLength}
                    </p>
                </div>
            )}
            
            {error && (
                <p id={`${name}-error`} className="mt-1 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

/**
 * Loading Button Component
 */
export const LoadingButton = ({
    type = 'button',
    onClick,
    loading = false,
    disabled = false,
    children,
    variant = 'primary',
    fullWidth = false
}) => {
    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-700 text-white',
        secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
        success: 'bg-green-600 hover:bg-green-700 text-white',
        danger: 'bg-red-600 hover:bg-red-700 text-white'
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
                ${variants[variant]}
                ${fullWidth ? 'w-full' : ''}
                px-6 py-3 rounded-lg font-semibold transition-colors
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center justify-center
            `}
        >
            {loading && (
                <svg 
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24"
                >
                    <circle 
                        className="opacity-25" 
                        cx="12" 
                        cy="12" 
                        r="10" 
                        stroke="currentColor" 
                        strokeWidth="4"
                    />
                    <path 
                        className="opacity-75" 
                        fill="currentColor" 
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                </svg>
            )}
            {loading ? 'Processing...' : children}
        </button>
    );
};

/**
 * Form Section Component
 */
export const FormSection = ({ title, description, children }) => {
    return (
        <div className="mb-8">
            <div className="border-b border-gray-200 pb-3 mb-6">
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                {description && (
                    <p className="text-sm text-gray-600 mt-1">{description}</p>
                )}
            </div>
            {children}
        </div>
    );
};

/**
 * Alert Component
 */
export const Alert = ({ type = 'info', message, onClose }) => {
    const types = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        info: 'bg-blue-50 border-blue-200 text-blue-800'
    };

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    return (
        <div className={`${types[type]} border rounded-lg p-4 mb-4 flex items-start`} role="alert">
            <span className="text-xl mr-3">{icons[type]}</span>
            <div className="flex-1">
                <p className="text-sm font-medium">{message}</p>
            </div>
            {onClose && (
                <button
                    onClick={onClose}
                    className="ml-auto text-gray-400 hover:text-gray-600"
                    aria-label="Close alert"
                >
                    ✕
                </button>
            )}
        </div>
    );
};
