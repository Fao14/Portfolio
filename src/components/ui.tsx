import { useEffect, type ReactNode } from 'react'
import { Link } from '../router'
import { Icon } from './Icon'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Eyebrow({ children, icon }: { children: ReactNode; icon?: string }) {
  return (
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand">
      {icon && <Icon name={icon} className="size-4" strokeWidth={2.2} />}
      {children}
    </p>
  )
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
      {children}
    </span>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-brand/25 bg-white px-2.5 py-1 text-xs font-medium text-brand-dark">
      {children}
    </span>
  )
}

type ButtonProps = {
  to?: string
  href?: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  icon?: string
  className?: string
}

export function Button({ to, href, children, variant = 'primary', icon = 'arrowRight', className = '' }: ButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark'
      : 'border border-ink/15 bg-white text-ink hover:border-brand hover:text-brand'
  const cls = `group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${styles} ${className}`
  const content = (
    <>
      {children}
      <Icon name={icon} className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
    </>
  )
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {content}
      </a>
    )
  return (
    <Link to={to ?? '/'} className={cls}>
      {content}
    </Link>
  )
}

// Shows a website screenshot inside a simple browser window frame.
export function BrowserFrame({
  src,
  alt,
  url,
  className = '',
  eager = false,
}: {
  src: string
  alt: string
  url?: string
  className?: string
  eager?: boolean
}) {
  return (
    <figure className={`overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-white px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        {url && (
          <span className="ml-3 truncate rounded-md bg-canvas px-3 py-0.5 text-[11px] text-muted">{url}</span>
        )}
      </div>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className="block w-full" />
    </figure>
  )
}

// Renders text where words wrapped in *stars* get the serif, pink highlight.
export function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i} className="font-serif font-normal italic text-brand">
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

// A design screenshot in a soft frame. Tall Figma captures scroll inside the frame.
export function ScreenFrame({
  src,
  alt,
  caption,
  tall = false,
  eager = false,
  className = '',
}: {
  src: string
  alt: string
  caption?: string
  tall?: boolean
  eager?: boolean
  className?: string
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xl shadow-ink/5 sm:p-3">
        <div className={`overflow-hidden rounded-xl ${tall ? 'max-h-[560px] overflow-y-auto' : ''}`}>
          <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className="block w-full" />
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>}
    </figure>
  )
}

// Opens one or more images in a full-screen pop-up.
export function Lightbox({
  title,
  subtitle,
  images,
  onClose,
}: {
  title: string
  subtitle?: string
  images: string[]
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-10"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white text-ink shadow-lg hover:text-brand"
        aria-label="Close"
      >
        <Icon name="close" className="size-5" />
      </button>
      <figure
        className="max-h-full w-full max-w-5xl overflow-auto rounded-2xl bg-white shadow-2xl"
        onClick={(ev) => ev.stopPropagation()}
      >
        <figcaption className="sticky top-0 z-10 border-b border-line bg-white/95 p-5 pr-14 backdrop-blur">
          <p className="font-bold">{title}</p>
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
        </figcaption>
        {images.map((src, i) => (
          <img key={src} src={src} alt={`${title}, image ${i + 1}`} loading={i < 2 ? 'eager' : 'lazy'} className="block w-full" />
        ))}
      </figure>
    </div>
  )
}

// A simple CSS laptop mockup with a screenshot on its screen.
export function Laptop({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-t-xl border-[6px] border-b-0 border-zinc-900 bg-zinc-900 shadow-2xl shadow-black/40 sm:rounded-t-2xl sm:border-[10px] sm:border-b-0">
        <div className="aspect-[16/10] overflow-hidden rounded-t-md bg-white">
          <img src={src} alt={alt} loading="lazy" className="size-full object-cover object-left-top" />
        </div>
      </div>
      <div className="relative mx-[-7%] h-2.5 rounded-b-xl bg-gradient-to-b from-zinc-300 to-zinc-500 sm:h-3.5">
        <span className="absolute top-0 left-1/2 h-1 w-1/6 -translate-x-1/2 rounded-b-md bg-zinc-400" />
      </div>
    </div>
  )
}
