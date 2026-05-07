import { Link } from 'react-router-dom'
import { Phone, MapPin, ArrowRight } from 'lucide-react'
import {
  Scissors, Flower2, Droplets, Home as HomeIcon, Sparkles, Sun, CloudRain,
} from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import CTABlock from '../components/CTABlock'
import { services } from '../data/services'

const suburbs = [
  'Tuggerah', 'Wyong', 'The Entrance', 'Toukley',
  'Gosford', 'Terrigal', 'Central Coast Wide',
]

const galleryItems = [
  { label: 'Lawn Mowing' },
  { label: 'Garden Care' },
  { label: 'Pressure Washing' },
  { label: 'Window Washing' },
]

const iconComponents: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties; 'aria-hidden'?: 'true' }>> = {
  Scissors, Flower2, Droplets, Home: HomeIcon, Sparkles, Sun, CloudRain,
}

export default function Home() {
  return (
    <main className="page-fade pb-20 md:pb-0" id="main-content">

      {/* ── HERO ── */}
      <section
        aria-label="Hero"
        style={{ background: '#0D0D0D', minHeight: '92vh', display: 'flex', flexDirection: 'column' }}
      >
        <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-16 sm:py-20 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Left — 60% */}
            <div className="lg:col-span-3 flex flex-col gap-7">
              {/* Eyebrow */}
              <div className="inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5"
                style={{ border: '1px solid rgba(255,255,255,0.15)', fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, color: '#fff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                <MapPin size={11} aria-hidden="true" />
                Central Coast · Tuggerah Lakes · NSW
              </div>

              {/* H1 */}
              <h1
                className="leading-none"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(72px,10vw,120px)', lineHeight: 0.95, color: '#fff' }}
              >
                YOUR PROPERTY,<br />
                <span style={{ color: 'var(--purple)' }}>PERFECT</span><br />
                SHAPE.
              </h1>

              {/* Sub copy */}
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 440, lineHeight: 1.7 }}>
                Hamish works hard to keep your property in perfect shape — from regular lawn mowing to full exterior cleans.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2">
                {['Professional', 'Reliable', 'Affordable', 'Hard Working'].map((badge) => (
                  <span
                    key={badge}
                    style={{
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: 999,
                      padding: '4px 12px',
                      fontFamily: 'var(--font-body)',
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#fff',
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Phone block */}
              <div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800, color: 'var(--green)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>
                  Free Quote
                </p>
                <a
                  href="tel:+61484345699"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(32px,4vw,48px)',
                    color: '#fff',
                    letterSpacing: '0.04em',
                    textDecoration: 'none',
                    lineHeight: 1,
                    display: 'block',
                  }}
                  aria-label="Call Hamish on 0484 345 699"
                >
                  0484 345 699
                </a>
              </div>

              {/* CTA row */}
              <div className="flex items-center gap-6 flex-wrap">
                <a href="tel:+61484345699" className="btn-primary">
                  <Phone size={18} aria-hidden="true" />
                  CALL NOW
                </a>
                <Link to="/services" className="btn-secondary">
                  View Services
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right — 40% */}
            <div className="lg:col-span-2">
              <div
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 8,
                  padding: 28,
                }}
              >
                {/* Card header */}
                <div className="flex items-center justify-between mb-5">
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Services
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 13,
                      background: 'var(--purple)',
                      color: '#fff',
                      borderRadius: 4,
                      padding: '2px 8px',
                    }}
                  >
                    7
                  </span>
                </div>

                {/* Service rows */}
                <ul className="flex flex-col">
                  {services.map((s) => {
                    const Icon = iconComponents[s.icon] ?? Sparkles
                    return (
                      <li
                        key={s.id}
                        className="flex items-center gap-3 py-3"
                        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                      >
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 4,
                            background: 'var(--purple)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={14} style={{ color: '#fff' }} aria-hidden="true" />
                        </div>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: '#fff' }}>
                          {s.name}
                        </span>
                      </li>
                    )
                  })}
                </ul>

                {/* Card footer */}
                <div className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      background: 'var(--green-bg)',
                      color: 'var(--green)',
                      fontFamily: 'var(--font-body)',
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      borderRadius: 4,
                      padding: '3px 8px',
                      marginBottom: 8,
                    }}
                  >
                    Free Quotes On Every Job
                  </span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                    Call 0484 345 699
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat bar */}
        <div
          className="w-full"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-3 gap-4 text-center">
            {[
              { value: '7', label: 'Services' },
              { value: 'FREE', label: 'Quotes' },
              { value: 'CENTRAL COAST', label: 'NSW' },
            ].map(({ value, label }) => (
              <div key={value} className="flex flex-col items-center gap-1">
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: '#fff', letterSpacing: '0.04em' }}>
                  {value}
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-20 px-4 sm:px-6 bg-white" aria-labelledby="services-preview-heading">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800, color: 'var(--purple)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
              What Hamish Does
            </p>
            <h2
              id="services-preview-heading"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px,6vw,72px)', color: '#0D0D0D', lineHeight: 1 }}
            >
              Property services you can rely on
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {services.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} variant="compact" />
            ))}
          </div>

          <div>
            <Link to="/services" className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-[var(--purple-dark)]"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--purple)', fontSize: 15 }}>
              View all 7 services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── AREA STRIP ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: 'var(--purple)' }} aria-label="Service areas">
        <div className="max-w-6xl mx-auto text-center">
          <h2
            className="mb-6"
            style={{ fontFamily: 'var(--font-display)', fontSize: 56, color: '#fff', letterSpacing: '0.02em', lineHeight: 1 }}
          >
            We Come To You
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {suburbs.map((suburb) => (
              <span
                key={suburb}
                className="inline-flex items-center gap-1"
                style={{
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 4,
                  padding: '5px 12px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#fff',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                <MapPin size={10} aria-hidden="true" />
                {suburb}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="py-20 px-4 sm:px-6 bg-white" aria-labelledby="gallery-heading">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800, color: 'var(--purple)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
              Our Work
            </p>
            <h2
              id="gallery-heading"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px,6vw,72px)', color: '#0D0D0D', lineHeight: 1 }}
            >
              Proudly Serving The Central Coast
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {galleryItems.map((item) => (
              <div
                key={item.label}
                className="aspect-square flex flex-col items-center justify-center gap-2"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 6,
                }}
                aria-label={`${item.label} photo placeholder`}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: '#fff', letterSpacing: '0.08em' }}>
                  {item.label.toUpperCase()}
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Photo Coming Soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST SIGNALS ── */}
      <section
        className="py-20 px-4 sm:px-6"
        style={{ background: '#0D0D0D' }}
        aria-labelledby="trust-heading"
      >
        <div className="max-w-6xl mx-auto">
          <h2 id="trust-heading" className="sr-only">Why choose Purple Property Maintenance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {[
              {
                stat: '100%',
                title: 'Free Quotes',
                body: 'No cost, no obligation. Hamish will give you an honest price before any work begins.',
              },
              {
                stat: 'LOCAL',
                title: 'Locally Owned',
                body: 'Based on the Central Coast, Hamish is your neighbour — not a franchise. He cares about the community.',
              },
              {
                stat: '★★★★★',
                title: 'Hard Working',
                body: 'Hamish takes pride in every job. Your property gets the attention it deserves — every single visit.',
              },
            ].map(({ stat, title, body }, i) => (
              <article
                key={title}
                className="py-10 px-8 flex flex-col gap-3"
                style={{
                  borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.1)' : undefined,
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: 'var(--purple)', letterSpacing: '0.02em', lineHeight: 1 }}>
                  {stat}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: '#fff', letterSpacing: '0.02em' }}>
                  {title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABlock />
    </main>
  )
}
