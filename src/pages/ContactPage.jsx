import { Contact } from '../components/Sections'
import { PageShell } from './PageShell'

export function ContactPage() {
  return (
    <PageShell title="Contact" intro="Stel je vraag, plan een vrijblijvende kennismaking of laat weten wanneer je goed bereikbaar bent.">
      <Contact />
    </PageShell>
  )
}
