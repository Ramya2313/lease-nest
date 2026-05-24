const sizes = {
  sm:  'w-4 h-4 border-2',
  md:  'w-6 h-6 border-2',
  lg:  'w-10 h-10 border-3',
  xl:  'w-16 h-16 border-4',
}

export default function Loader({ size = 'md', className = '', fullscreen = false }) {
  const spinner = (
    <span
      className={[
        'inline-block rounded-full border-brand-700 border-t-brand-400 animate-spin',
        sizes[size] || sizes.md,
        className,
      ].join(' ')}
    />
  )

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-surface/70 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-4">
          <span className="w-12 h-12 rounded-full border-4 border-brand-800 border-t-brand-400 animate-spin" />
          <p className="text-sm text-muted font-body">Loading…</p>
        </div>
      </div>
    )
  }

  return spinner
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <Loader size="lg" />
    </div>
  )
}