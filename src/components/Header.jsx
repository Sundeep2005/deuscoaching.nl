import { useEffect, useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems } from '../data/siteData'
import { assetUrl } from '../utils/assets'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  const solidHeader = scrolled || open

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 text-white transition-all duration-300 ${
        solidHeader
          ? 'border-b border-white/10 bg-forest/94 shadow-sm backdrop-blur-xl'
          : 'border-b border-white/0 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="DEUScoaching home">
          <img src={assetUrl('assets/deuscoaching-logo.png')} alt="DEUScoaching" className="h-12 w-12 object-contain" />
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-white/90">DEUScoaching</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Hoofdnavigatie">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-white ${isActive ? 'text-white' : 'text-white/78'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden rounded-md bg-copper px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-copperDark lg:inline-flex"
        >
          Vrijblijvende intake
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Menu openen"
        >
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-forest px-5 py-5 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Mobiele navigatie">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className="rounded-md px-3 py-3 text-base font-medium text-white/82 hover:bg-white/8 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
