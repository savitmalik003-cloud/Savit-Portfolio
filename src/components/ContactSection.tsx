import FadeIn from './FadeIn'
import ContactButton from './ContactButton'

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{ background: '#0C0C0C', textAlign: 'center' }}
      className="px-5 sm:px-8 md:px-10 py-24 sm:py-32 md:py-40"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading"
          style={{
            fontWeight: 900,
            textTransform: 'uppercase',
            fontSize: 'clamp(2.5rem,10vw,100px)',
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            marginBottom: 32,
          }}
        >
          Let&apos;s work
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <p
          style={{
            color: '#D7E2EA',
            fontWeight: 300,
            fontSize: 'clamp(0.9rem,2vw,1.4rem)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: 48,
            opacity: 0.6,
          }}
        >
          Ready to grow your business?
        </p>
      </FadeIn>
      <FadeIn delay={0.2} y={20}>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          <ContactButton
            label="savit@example.com"
            onClick={() => window.open('mailto:savit@example.com')}
          />
          <button
            style={{
              background: 'transparent',
              border: '2px solid #D7E2EA',
              color: '#D7E2EA',
              fontFamily: "'Kanit', sans-serif",
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              borderRadius: 9999,
              padding: 'clamp(10px,1.5vw,16px) clamp(24px,3vw,40px)',
              cursor: 'pointer',
              fontSize: 'clamp(0.85rem,1.3vw,1.1rem)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.background = 'rgba(215,226,234,0.1)')}
            onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.background = 'transparent')}
            onClick={() => window.open('https://www.linkedin.com/in/savit-chaudhary', '_blank')}
          >
            LinkedIn ↗
          </button>
        </div>
      </FadeIn>
      <p
        style={{
          color: '#D7E2EA',
          opacity: 0.25,
          fontWeight: 300,
          fontSize: '0.8rem',
          marginTop: 96,
          letterSpacing: '0.08em',
        }}
      >
        © {new Date().getFullYear()} SAVIT CHAUDHARY — ALL RIGHTS RESERVED
      </p>
    </section>
  )
}
