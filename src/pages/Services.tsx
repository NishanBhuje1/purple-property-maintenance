import { Phone } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import CTABlock from '../components/CTABlock'
import { services } from '../data/services'

export default function Services() {
  return (
    <main className="page-fade pb-20 md:pb-0" id="main-content">

      {/* ── HERO ── */}
      <section
        className="py-20 px-4 sm:px-6 text-center"
        style={{ background: '#0D0D0D' }}
        aria-label="Services introduction"
      >
        <div className="max-w-4xl mx-auto">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800, color: 'var(--purple)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>
            Everything Your Property Needs
          </p>
          <h1
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(64px,10vw,120px)', color: '#fff', lineHeight: 0.95, letterSpacing: '0.02em', marginBottom: 20 }}
          >
            OUR SERVICES
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            From a quick lawn mow to a full exterior wash-down — Hamish handles it all on the Central Coast.
          </p>
        </div>
      </section>

      {/* ── ALL SERVICES GRID ── */}
      <section className="py-20 px-4 sm:px-6 bg-white" aria-labelledby="all-services-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="all-services-heading" className="sr-only">All services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} variant="full" />
            ))}
          </div>
        </div>
      </section>

      {/* ── ANYTHING ELSE ── */}
      <section
        className="py-14 px-4 sm:px-6"
        style={{ background: 'var(--warm-gray)' }}
        aria-label="Custom requests"
      >
        <div className="max-w-xl mx-auto">
          <div
            className="p-8 text-center text-white"
            style={{ background: '#0D0D0D', borderRadius: 8 }}
          >
            <h2
              className="mb-3"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,48px)', lineHeight: 1, letterSpacing: '0.02em' }}
            >
              Need Something Else?
            </h2>
            <p
              className="mb-6 leading-relaxed"
              style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(255,255,255,0.6)' }}
            >
              Don't see exactly what you're after? Give Hamish a call — he's happy to discuss your needs and give you a free quote.
            </p>
            <a
              href="tel:+61484345699"
              className="inline-flex items-center gap-2"
              style={{
                background: 'var(--purple)',
                color: '#fff',
                fontFamily: 'var(--font-display)',
                fontSize: 22,
                letterSpacing: '0.04em',
                padding: '14px 32px',
                borderRadius: 4,
                textDecoration: 'none',
                lineHeight: 1,
              }}
              aria-label="Call Hamish on 0484 345 699"
            >
              <Phone size={18} aria-hidden="true" />
              CALL HAMISH — 0484 345 699
            </a>
          </div>
        </div>
      </section>

      <CTABlock />
    </main>
  )
}
