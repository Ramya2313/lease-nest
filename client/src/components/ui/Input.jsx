import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    icon,
    iconRight,
    className = '',
    wrapperClass = '',
    type = 'text',
    ...props
  },
  ref
) {
  return (
    <div className={`flex flex-col gap-1.5 ${wrapperClass}`}>
      {label && (
        <label className="text-xs font-display font-semibold text-gray-400 tracking-wide uppercase">
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          type={type}
          className={[
            'w-full bg-surface border rounded-xl px-4 py-2.5 text-sm text-white',
            'placeholder-surface-muted focus:outline-none transition-colors',
            error
              ? 'border-red-700 focus:border-red-500 focus:ring-1 focus:ring-red-500'
              : 'border-surface-border focus:border-brand-500 focus:ring-1 focus:ring-brand-500',
            icon      ? 'pl-10' : '',
            iconRight ? 'pr-10' : '',
            className,
          ].join(' ')}
          {...props}
        />
        {iconRight && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            {iconRight}
          </span>
        )}
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  )
})

export default Input