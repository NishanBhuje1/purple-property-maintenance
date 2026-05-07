import {
  Scissors, Flower2, Droplets, Home, Sparkles, Sun, CloudRain,
} from 'lucide-react'
import type { Service } from '../data/services'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties; 'aria-hidden'?: 'true' }>> = {
  Scissors,
  Flower2,
  Droplets,
  Home,
  Sparkles,
  Sun,
  CloudRain,
}

interface ServiceCardProps {
  service: Service
  variant?: 'compact' | 'full'
}

export default function ServiceCard({ service, variant = 'full' }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Sparkles

  if (variant === 'compact') {
    return (
      <article className="service-card p-5 flex flex-col gap-3">
        <div
          className="w-10 h-10 flex items-center justify-center flex-shrink-0"
          style={{ background: 'var(--purple-bg)', borderRadius: 4 }}
        >
          <Icon size={20} style={{ color: 'var(--purple)' }} aria-hidden="true" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--text)', lineHeight: 1 }}>{service.name}</h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{service.shortDesc}</p>
      </article>
    )
  }

  return (
    <article className="service-card flex flex-col">
      {/* Dark photo placeholder */}
      <div
        className="w-full h-44 flex flex-col items-center justify-center gap-2"
        style={{ background: '#1a1a1a', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        aria-hidden="true"
      >
        <span
          style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: '#fff', letterSpacing: '0.08em' }}
        >
          {service.name.toUpperCase()}
        </span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Photo Coming Soon
        </span>
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        <div
          className="w-10 h-10 flex items-center justify-center flex-shrink-0"
          style={{ background: 'var(--purple-bg)', borderRadius: 4 }}
        >
          <Icon size={20} style={{ color: 'var(--purple)' }} aria-hidden="true" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--text)', lineHeight: 1 }}>{service.name}</h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, flex: 1 }}>{service.description}</p>
        <a
          href="tel:+61484345699"
          className="text-sm font-semibold hover:text-[var(--purple-dark)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--purple-light)] rounded"
          style={{ color: 'var(--purple)', fontFamily: 'var(--font-body)' }}
          aria-label={`Call Hamish about ${service.name}`}
        >
          Get a free quote →
        </a>
      </div>
    </article>
  )
}
