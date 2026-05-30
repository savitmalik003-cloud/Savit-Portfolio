import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const PROJECTS = [
  {
    num: '01',
    cat: 'Client',
    name: 'GrowthLab Agency',
    imgs: {
      c1a: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      c1b: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      c2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    },
  },
  {
    num: '02',
    cat: 'Personal',
    name: 'Aura Brand Identity',
    imgs: {
      c1a: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      c1b: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      c2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    },
  },
  {
    num: '03',
    cat: 'Client',
    name: 'Solaris Digital',
    imgs: {
      c1a: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      c1b: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      c2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    },
  },
]

const TOTAL = PROJECTS.length

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const targetScale = 1 - (TOTAL - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])
  const borderR = 'clamp(30px,5vw,60px)'

  return (
    <div ref={containerRef} style={{ height: '85vh', position: 'relative' }}>
      <motion.div
        style={{
          scale,
          position: 'sticky',
          top: `${96 + index * 28}px`,
          background: '#0C0C0C',
          border: '2px solid #D7E2EA',
          borderRadius: borderR,
          padding: 'clamp(16px,3vw,32px)',
          transformOrigin: 'top center',
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 'clamp(12px,2vw,24px)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 'clamp(8px,2vw,20px)', flexWrap: 'wrap' }}>
            <span
              style={{
                fontWeight: 900,
                fontSize: 'clamp(2.5rem,8vw,100px)',
                color: '#D7E2EA',
                lineHeight: 1,
              }}
            >
              {project.num}
            </span>
            <div>
              <p
                style={{
                  color: '#D7E2EA',
                  fontWeight: 300,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  fontSize: 'clamp(0.7rem,1.2vw,1rem)',
                  opacity: 0.6,
                }}
              >
                {project.cat}
              </p>
              <p
                style={{
                  color: '#D7E2EA',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  fontSize: 'clamp(1rem,2.5vw,2.2rem)',
                  letterSpacing: '0.02em',
                }}
              >
                {project.name}
              </p>
            </div>
          </div>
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
              padding: 'clamp(8px,1vw,12px) clamp(20px,2.5vw,32px)',
              cursor: 'pointer',
              fontSize: 'clamp(0.75rem,1.2vw,1rem)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.background = 'rgba(215,226,234,0.1)')}
            onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.background = 'transparent')}
          >
            Live Project
          </button>
        </div>

        {/* Image grid */}
        <div style={{ display: 'flex', gap: 'clamp(8px,1.5vw,16px)' }}>
          <div style={{ flex: '0 0 40%', display: 'flex', flexDirection: 'column', gap: 'clamp(8px,1.5vw,16px)' }}>
            <img
              src={project.imgs.c1a}
              alt={project.name}
              style={{
                width: '100%',
                height: 'clamp(120px,15vw,220px)',
                objectFit: 'cover',
                borderRadius: borderR,
              }}
            />
            <img
              src={project.imgs.c1b}
              alt={project.name}
              style={{
                width: '100%',
                height: 'clamp(140px,20vw,320px)',
                objectFit: 'cover',
                borderRadius: borderR,
              }}
            />
          </div>
          <div style={{ flex: '0 0 60%' }}>
            <img
              src={project.imgs.c2}
              alt={project.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: borderR }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        background: '#0C0C0C',
        borderRadius: 'clamp(30px,6vw,60px) clamp(30px,6vw,60px) 0 0',
        marginTop: -40,
        position: 'relative',
        zIndex: 10,
      }}
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <h2
        className="hero-heading"
        style={{
          fontWeight: 900,
          textTransform: 'uppercase',
          textAlign: 'center',
          fontSize: 'clamp(3rem,12vw,120px)',
          lineHeight: 0.9,
          letterSpacing: '-0.02em',
          marginBottom: 'clamp(48px,8vw,100px)',
        }}
      >
        Projects
      </h2>
      <div>
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.num} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
