export function SectionHeader({ title, children, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <h2 className="text-3xl font-semibold leading-tight text-ink md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-8 text-stone">{children}</p>}
    </div>
  )
}
