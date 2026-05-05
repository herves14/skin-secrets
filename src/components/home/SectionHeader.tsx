interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeader({ eyebrow, title, subtitle, center = true }: Props) {
  return (
    <div
      style={{
        textAlign: center ? 'center' : 'left',
        marginBottom: '52px',
      }}
    >
      <p
        style={{
          fontSize: '10px',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '12px',
          fontFamily: 'var(--font-sans)',
          fontWeight: 400,
        }}
      >
        {eyebrow}
      </p>
      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(26px, 3.5vw, 44px)',
          fontWeight: 300,
          color: 'var(--dark)',
          marginBottom: subtitle ? '10px' : '0',
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: '13px',
            color: 'var(--text-muted)',
            fontWeight: 300,
            letterSpacing: '0.3px',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {subtitle}
        </p>
      )}
      <div
        style={{
          width: '56px',
          height: '1px',
          background: 'var(--gold)',
          margin: center ? '18px auto 0' : '18px 0 0',
        }}
      />
    </div>
  )
}