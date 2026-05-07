import { Phone, Clock, CheckCircle } from 'lucide-react'
import CTABlock from '../components/CTABlock'

const suburbs = [
  'Tuggerah', 'Wyong', 'The Entrance', 'Toukley',
  'Gosford', 'Terrigal', 'Bateau Bay', 'Long Jetty',
  'Budgewoi', 'Umina Beach', 'Central Coast Wide',
]

const hours = [
  { day: 'Monday – Friday', time: '7:00 am – 6:00 pm' },
  { day: 'Saturday', time: '7:00 am – 4:00 pm' },
  { day: 'Sunday', time: 'By arrangement' },
]

const expectations = [
  'Hamish will call you back promptly',
  'Free on-site or phone quote — no pressure',
  'Clear, upfront pricing before work begins',
  'Punctual and professional on every visit',
  'You only pay once you\'re satisfied',
]

export default function Contact() {
  return (
    <main className="page-fade pb-20 md:pb-0" id="main-content">

      {/* ── HERO ── */}
      <section
        className="py-20 px-4 sm:px-6 text-center"
        style={{ background: '#0D0D0D' }}
        aria-label="Contact introduction"
      >
        <div className="max-w-2xl mx-auto">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800, color: 'var(--purple)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>
            Get In Touch
          </p>
          <h1
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(72px,10vw,120px)', color: '#fff', lineHeight: 0.95, letterSpacing: '0.02em', marginBottom: 20 }}
          >
            CALL HAMISH.
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 32 }}>
            Give Hamish a call for a free, no-obligation quote. He services the entire Central Coast and Tuggerah Lakes area.
          </p>
          <a
            href="tel:+61484345699"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto"
            style={{
              background: 'var(--purple)',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontSize: 32,
              letterSpacing: '0.04em',
              padding: '18px 40px',
              borderRadius: 4,
              textDecoration: 'none',
              lineHeight: 1,
            }}
            aria-label="Call Hamish on 0484 345 699"
          >
            <Phone size={26} aria-hidden="true" />
            0484 345 699
          </a>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 12, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Free quotes · No obligation · Central Coast NSW
          </p>
        </div>
      </section>

      {/* ── INFO GRID ── */}
      <section className="py-20 px-4 sm:px-6 bg-white" aria-label="Service area and hours">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Map + suburbs */}
          <div>
            <h2
              className="mb-5"
              style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--text)', letterSpacing: '0.02em', lineHeight: 1 }}
            >
              SERVICE AREA
            </h2>
            <div
              className="w-full overflow-hidden border border-[var(--border)] mb-5"
              style={{ height: 280, borderRadius: 6 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53347.66553273241!2d151.4923176!3d-33.31282565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b72cfe6359cba5d%3A0x2a017d6844bdda50!2sTuggerah%20Lake!5e0!3m2!1sen!2sau!4v1778077250093!5m2!1sen!2sau"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tuggerah Lake, Central Coast NSW"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {suburbs.map((suburb) => (
                <span
                  key={suburb}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: 4,
                    padding: '4px 10px',
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    background: '#fff',
                  }}
                >
                  {suburb}
                </span>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Hours */}
            <article
              className="border border-[var(--border)] p-6"
              style={{ borderRadius: 6, background: '#fff' }}
            >
              <div className="flex items-center gap-2 mb-5">
                <Clock size={18} style={{ color: 'var(--purple)' }} aria-hidden="true" />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text)', letterSpacing: '0.02em', lineHeight: 1 }}>
                  HOURS
                </h2>
              </div>
              <ul className="space-y-0">
                {hours.map(({ day, time }) => (
                  <li
                    key={day}
                    className="flex justify-between items-center py-3"
                    style={{ borderBottom: '1px solid var(--border)' }}
                  >
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--text)', letterSpacing: '0.02em' }}>
                      {day}
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-muted)' }}>
                      {time}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {/* What to expect */}
            <article
              className="border border-[var(--border)] p-6"
              style={{ borderRadius: 6, background: '#fff' }}
            >
              <h2
                className="mb-5"
                style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text)', letterSpacing: '0.02em', lineHeight: 1 }}
              >
                WHAT TO EXPECT
              </h2>
              <ul className="space-y-3">
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={17} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--purple)' }} aria-hidden="true" />
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <CTABlock
        heading="ONE CALL IS ALL IT TAKES."
        subtext="Hamish will sort out a time that works for you — free quote, no fuss."
      />
    </main>
  )
}
