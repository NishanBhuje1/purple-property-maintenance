import { NavLink } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--purple-light)] rounded px-1 pb-0.5 ${
      isActive
        ? 'text-[var(--purple)] border-b-2 border-[var(--purple)]'
        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[var(--border)]" style={{ height: 60 }}>
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between"
        style={{ height: 60 }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <NavLink to="/" className="flex flex-col flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--purple-light)] rounded leading-none" aria-label="Purple Property Maintenance home">
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--purple)', lineHeight: 1 }}>
            PURPLE
          </span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.04em', lineHeight: 1.2 }}>
            PROPERTY MAINTENANCE
          </span>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>

        {/* Phone CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+61484345699"
            className="hidden sm:inline-flex items-center gap-2 text-white text-sm font-bold px-4 py-2 focus-visible:outline-2 focus-visible:outline-[var(--purple-light)]"
            style={{ background: '#0D0D0D', borderRadius: 6, fontFamily: 'var(--font-body)' }}
            aria-label="Call Hamish on 0484 345 699"
          >
            <Phone size={14} aria-hidden="true" />
            0484 345 699
          </a>
          <button
            className="md:hidden p-2 rounded text-[var(--text-muted)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--purple-light)]"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-white px-4 py-5 flex flex-col gap-5">
          <NavLink to="/" className={linkClass} end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/services" className={linkClass} onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>Contact</NavLink>
          <a
            href="tel:+61484345699"
            className="inline-flex items-center justify-center gap-2 text-white font-bold py-3 sm:hidden"
            style={{ background: '#0D0D0D', borderRadius: 6, fontFamily: 'var(--font-body)' }}
            onClick={() => setOpen(false)}
          >
            <Phone size={16} aria-hidden="true" />
            Call Hamish — 0484 345 699
          </a>
        </div>
      )}
    </header>
  )
}
