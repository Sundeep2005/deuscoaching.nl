export function PageShell({ title, intro, children }) {
  return (
    <>
      <section className="bg-forest px-5 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">{intro}</p>}
        </div>
      </section>
      {children}
    </>
  )
}
