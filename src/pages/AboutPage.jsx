import { About } from '../components/Sections'
import { PageShell } from './PageShell'

export function AboutPage() {
  return (
    <PageShell title="Over Mij" intro="Van de plek der moeite naar de plek der vreugde; daar begeleid ik mensen naartoe.">
      <About />
    </PageShell>
  )
}
