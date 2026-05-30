import FadeIn from './FadeIn'

const SERVICES = [
  {
    num: '01',
    name: 'SEO Strategy',
    desc: 'End-to-end search engine optimization — from technical audits to content strategy — that drives organic traffic and sustainable rankings.',
  },
  {
    num: '02',
    name: 'Google Ads',
    desc: 'High-performing Google Search, Display, and Shopping campaigns with precision targeting and ROI-focused bid strategies.',
  },
  {
    num: '03',
    name: 'Meta Ads',
    desc: 'Creative-first Facebook and Instagram advertising that captures attention, builds audiences, and converts at every funnel stage.',
  },
  {
    num: '04',
    name: 'Social Media',
    desc: 'Strategic social media management and content planning that builds brand presence and drives meaningful engagement across platforms.',
  },
  {
    num: '05',
    name: 'Web Growth',
    desc: 'Conversion rate optimization, landing page strategy, and analytics setup that turns your website into your best-performing sales channel.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{
        background: '#FFFFFF',
        borderRadius: 'clamp(30px,6vw,60px) clamp(30px,6vw,60px) 0 0',
      }}
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn>
        <h2
          style={{
            color: '#0C0C0C',
            fontWeight: 900,
            textTransform: 'uppercase',
            textAlign: 'center',
            fontSize: 'clamp(3rem,12vw,120px)',
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            marginBottom: 'clamp(48px,8vw,112px)',
          }}
        >
          Services
        </h2>
      </FadeIn>

      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {SERVICES.map((s, i) => (
          <FadeIn key={s.num} delay={i * 0.1}>
            <div
              style={{
                borderTop: '1px solid rgba(12,12,12,0.15)',
                ...(i === SERVICES.length - 1 ? { borderBottom: '1px solid rgba(12,12,12,0.15)' } : {}),
                padding: 'clamp(24px,4vw,48px) 0',
                display: 'flex',
                gap: 'clamp(16px,3vw,40px)',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  fontWeight: 900,
                  fontSize: 'clamp(2.5rem,9vw,110px)',
                  color: '#0C0C0C',
                  lineHeight: 1,
                  minWidth: 'clamp(60px,9vw,110px)',
                  flexShrink: 0,
                }}
              >
                {s.num}
              </span>
              <div style={{ paddingTop: 8 }}>
                <p
                  style={{
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    fontSize: 'clamp(1rem,2vw,1.9rem)',
                    color: '#0C0C0C',
                    marginBottom: 8,
                  }}
                >
                  {s.name}
                </p>
                <p
                  style={{
                    fontWeight: 300,
                    lineHeight: 1.6,
                    fontSize: 'clamp(0.85rem,1.4vw,1.2rem)',
                    color: '#0C0C0C',
                    opacity: 0.55,
                    maxWidth: 520,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
