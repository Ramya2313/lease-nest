import { forwardRef } from 'react'
import Loader from './Loader'

const variants = {
  primary:  'bg-brand-600 hover:bg-brand-500 text-white',
  secondary:'bg-surface-card hover:bg-surface-muted border border-surface-border text-white',
  danger:   'bg-red-900/40 hover:bg-red-900/60 border border-red-800/50 text-red-400',
  ghost:    'bg-transparent hover:bg-surface-card text-gray-300 hover:text-white',
  outline:  'bg-transparent border border-brand-600 text-brand-400 hover:bg-brand-600/10',
}

const sizes = {
  sm:  'text-xs px-3 py-1.5 rounded-lg',
  md:  'text-sm px-4 py-2.5 rounded-xl',
  lg:  'text-base px-6 py-3 rounded-xl',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    className = '',
    icon,
    iconRight,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={[
        'inline-flex items-center justify-center gap-2 font-display font-semibold',
        'transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className,
      ].join(' ')}
      {...props}
    >
      {loading ? (
        <Loader size="sm" />
      ) : (
        <>
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
          {iconRight && <span className="shrink-0">{iconRight}</span>}
        </>
      )}
    </button>
  )
})

export default Button