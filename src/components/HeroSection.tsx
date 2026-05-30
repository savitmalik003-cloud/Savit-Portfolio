import FadeIn from './FadeIn'
import Magnet from './Magnet'
import ContactButton from './ContactButton'

const NAV_LINKS = ['About', 'Services', 'Projects', 'Contact']

export default function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      style={{ overflowX: 'clip' }}
      className="relative h-screen flex flex-col"
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav className="flex justify-between px-6 md:px-10 pt-6 md:pt-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70 cursor-pointer bg-transparent border-none"
              style={{ color: '#D7E2EA', fontFamily: "'Kanit', sans-serif" }}
            >
              {link}
            </button>
          ))}
        </nav>
      </FadeIn>

      {/* Hero heading */}
      <div className="overflow-hidden px-4 md:px-8">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full"
            style={{
              fontSize: 'clamp(12vw,16vw,17.5vw)',
              marginTop: 'clamp(-8px,-2vw,-20px)',
            }}
          >
            Hi, i&apos;m savit
          </h1>
        </FadeIn>
      </div>

      {/* Portrait */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 bottom-0 sm:bottom-0"
        style={{ width: 'clamp(200px,32vw,460px)' }}
      >
        <Magnet padding={150} strength={3}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
            alt="Savit Chaudhary"
            className="w-full block object-contain"
            style={{ willChange: 'transform' }}
          />
        </Magnet>
      </div>

      {/* Bottom bar */}
      <div
        className="flex justify-between items-end mt-auto relative z-20"
        style={{ padding: '0 clamp(20px,5vw,48px) clamp(24px,4vw,40px)' }}
      >
        <FadeIn delay={0.35} y={20}>
          <p
            className="font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{
              color: '#D7E2EA',
              fontSize: 'clamp(0.65rem,1.3vw,1.1rem)',
            }}
          >
            A digital marketing expert driving growth through SEO, ads &amp; strategy
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => scrollTo('contact')} />
        </FadeIn>
      </div>
    </section>
  )
}
