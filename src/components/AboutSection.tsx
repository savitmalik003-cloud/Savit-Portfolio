import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import ContactButton from './ContactButton'

const ABOUT_TEXT =
  "With more than five years of experience in digital marketing, i focus on SEO, paid advertising, and growth strategy. I truly enjoy working with businesses that aim to stand out and achieve remarkable results online. Let's build something incredible together!"

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{ background: '#0C0C0C', minHeight: '100vh', position: 'relative' }}
      className="flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20"
    >
      {/* Decorative images */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          className="absolute pointer-events-none w-[120px] sm:w-[160px] md:w-[210px]"
          style={{ top: '4%', left: 'clamp(8px,4vw,60px)' }}
        />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          className="absolute pointer-events-none w-[100px] sm:w-[140px] md:w-[180px]"
          style={{ bottom: '8%', left: 'clamp(12px,8vw,100px)' }}
        />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          className="absolute pointer-events-none w-[120px] sm:w-[160px] md:w-[210px]"
          style={{ top: '4%', right: 'clamp(8px,4vw,60px)' }}
        />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          className="absolute pointer-events-none w-[130px] sm:w-[170px] md:w-[220px]"
          style={{ bottom: '8%', right: 'clamp(12px,8vw,100px)' }}
        />
      </FadeIn>

      {/* Main content */}
      <div
        className="flex flex-col items-center text-center relative z-10 gap-10 sm:gap-14 md:gap-16"
        style={{ maxWidth: 640 }}
      >
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem,12vw,120px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text={ABOUT_TEXT}
          style={{
            color: '#D7E2EA',
            fontWeight: 500,
            lineHeight: 1.7,
            fontSize: 'clamp(1rem,1.8vw,1.3rem)',
            maxWidth: 560,
          }}
        />

        <div style={{ marginTop: 'clamp(32px,5vw,64px)' }}>
          <ContactButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} />
        </div>
      </div>
    </section>
  )
}
