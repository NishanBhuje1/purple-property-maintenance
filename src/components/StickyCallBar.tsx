import { ChevronRight } from 'lucide-react'

export default function StickyCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden" role="complementary" aria-label="Call us">
      <a
        href="tel:+61484345699"
        className="flex items-center justify-between w-full px-5 py-4 text-white"
        style={{
          background: '#0D0D0D',
          borderTop: '2px solid var(--purple)',
        }}
        aria-label="Call Hamish on 0484 345 699"
      >
        <div className="flex flex-col leading-tight">
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, letterSpacing: '0.1em' }}>
            CALL HAMISH
          </span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 700 }}>
            0484 345 699
          </span>
        </div>
        <ChevronRight size={22} style={{ color: 'var(--purple)' }} aria-hidden="true" />
      </a>
    </div>
  )
}
