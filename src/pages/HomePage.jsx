import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { Pillars, Reviews } from '../components/Sections'

export function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <Reviews />
      <section className="bg-paper px-5 py-20 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-md bg-forest p-8 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold">Klaar voor een eerste gesprek?</h2>
            <p className="mt-3 text-white/70">Plan een vrijblijvende kennismaking of stel je vraag via het contactformulier.</p>
          </div>
          <Link to="/contact" className="inline-flex rounded-md bg-copper px-6 py-4 text-sm font-semibold text-white hover:bg-copperDark">
            Naar contact
          </Link>
        </div>
      </section>
    </>
  )
}
