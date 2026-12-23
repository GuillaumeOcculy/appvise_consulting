'use client'

import Link from 'next/link'
import posthog from 'posthog-js'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-press shadow-[0_6px_24px_rgba(255,77,109,0.28)]',
  secondary: 'border border-border-button text-fg hover:border-primary hover:text-primary',
  ghost: 'text-primary hover:underline',
  inverse: 'bg-paper text-ink hover:bg-white',
} as const

const sizes = {
  default: 'py-3.5 px-8 text-base',
  sm: 'py-2.5 px-6 text-sm',
} as const

interface ButtonProps {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  href?: string
  target?: string
  rel?: string
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
}

export default function Button({
  variant = 'primary',
  size = 'default',
  href,
  target,
  rel,
  children,
  className = '',
  type = 'button',
  onClick,
}: ButtonProps) {
  const autoRel = target === '_blank' && !rel ? 'noopener noreferrer' : rel

  // Clics sur les appels à l'action de conversion : réservation d'appel et quiz.
  const handleClick = () => {
    if (href?.startsWith('/rendez-vous')) {
      posthog.capture('booking_cta_clicked', { destination: href, page_path: window.location.pathname, variant })
    } else if (href?.startsWith('/quiz')) {
      posthog.capture('quiz_cta_clicked', { destination: href, page_path: window.location.pathname, variant })
    }
    onClick?.()
  }

  const baseClasses = `inline-flex items-center justify-center rounded-lg font-body font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-2 focus:outline-primary focus:outline-offset-2 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('//')

    if (isExternal) {
      return (
        <a href={href} target={target} rel={autoRel} className={baseClasses} onClick={handleClick}>
          {children}
        </a>
      )
    }

    return (
      <Link href={href} target={target} rel={autoRel} className={baseClasses} onClick={handleClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {children}
    </button>
  )
}
