import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { contactItems, socialLinks } from '../data/siteData'
import { assetUrl } from '../utils/assets'

export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:px-8 lg:grid-cols-[0.8fr_1.5fr_1.2fr]">
        <div className="flex items-start gap-4">
          <img src={assetUrl('assets/deuscoaching-logo.png')} alt="DEUScoaching" className="h-16 w-16 object-contain" />
          <div>
            <h2 className="text-base font-semibold">DEUScoaching</h2>
            <p className="mt-2 text-sm leading-6 text-white/62">Voor echte beweging.</p>
            <div className="mt-4 flex gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/12 text-white/72 transition hover:-translate-y-0.5 hover:border-sage hover:text-sage"
                  aria-label={link.label}
                >
                  <FontAwesomeIcon icon={link.label === 'Instagram' ? faInstagram : faLinkedinIn} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-sage">Gegevens</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm text-white/64 sm:grid-cols-2">
            {contactItems.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-white/42">{item.label}</dt>
                <dd className="font-medium text-white">
                  {item.href ? (
                    <a href={item.href} className="transition hover:text-sage">
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-5 text-white/52">
            DEUScoaching is vrijgesteld van btw op grond van de kleineondernemersregeling (KOR).
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-sage">Certificering</h2>
          <img src={assetUrl('assets/nobco-emcc.png')} alt="NOBCO en EMCC logo" className="mt-4 h-auto w-40 object-contain" />
          <p className="mt-4 text-sm leading-6 text-white/64">
            Deuscoaching is gecertificeerd door de Nederlandse orde van beroepscoaches en conformeert zich aan de
            ethische code van deze organisatie.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/42">
        Copyright 2026 DEUScoaching. Alle rechten voorbehouden.
      </div>
    </footer>
  )
}
