import { Phone } from 'lucide-react'

interface CTABlockProps {
  heading?: string
  subtext?: string
}

export default function CTABlock({
  heading = 'Ready for a property that looks its best?',
  subtext = 'Call Hamish for a free, no-obligation quote. Professional, reliable, and affordable — every time.',
}: CTABlockProps) {
  return (
    <section
      className="text-white py-20 px-4 sm:px-6"
      style={{ background: 'var(--purple)' }}
      aria-label="Call to action"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2
          className="mb-4 leading-none"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px,5vw,64px)', letterSpacing: '0.02em' }}
        >
          {heading}
        </h2>
        <p
          className="mb-8 text-lg leading-relaxed"
          style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.8)' }}
        >
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+61484345699"
            className="inline-flex items-center gap-3 w-full sm:w-auto justify-center"
            style={{
              background: '#fff',
              color: 'var(--purple-dark)',
              fontFamily: 'var(--font-display)',
              fontSize: 28,
              letterSpacing: '0.04em',
              paddingLeft: '2.5rem',
              paddingRight: '2.5rem',
              paddingTop: '1.25rem',
              paddingBottom: '1.25rem',
              borderRadius: 4,
              lineHeight: 1,
              textDecoration: 'none',
            }}
            aria-label="Call Hamish on 0484 345 699"
          >
            <Phone size={22} aria-hidden="true" />
            Call Hamish — 0484 345 699
          </a>
        </div>
        <p
          className="mt-4"
          style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase' }}
        >
          No Obligation · Central Coast NSW
        </p>
      </div>
    </section>
  )
}
