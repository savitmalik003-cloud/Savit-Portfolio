interface ContactButtonProps {
  onClick?: () => void
  label?: string
}

export default function ContactButton({ onClick, label = 'Contact Me' }: ContactButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'linear-gradient(123deg,#011118 7%,#0066CC 37%,#0044AA 72%,#004488 100%)',
        outline: '2px solid rgba(180,210,255,0.6)',
        outlineOffset: '-3px',
        boxShadow: '0 4px 4px rgba(0,100,200,0.25), inset 4px 4px 12px #0055CC',
        color: '#fff',
        fontFamily: "'Kanit', sans-serif",
        fontWeight: 500,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        border: 'none',
        borderRadius: '9999px',
        cursor: 'pointer',
        fontSize: 'clamp(0.75rem,1.2vw,1rem)',
        transition: 'opacity 0.2s',
      }}
      className="px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base hover:opacity-85"
    >
      {label}
    </button>
  )
}
