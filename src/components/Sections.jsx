import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGoogle, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { StarIcon } from '@heroicons/react/20/solid'
import { ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { aboutPoints, contactItems, pillars, reviews, socialLinks } from '../data/siteData'
import { assetUrl } from '../utils/assets'
import { SectionHeader } from './SectionHeader'

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export function Pillars() {
  return (
    <section className="bg-paper py-20">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-3">
        {pillars.map((pillar, index) => (
          <motion.article
            key={pillar.title}
            className="rounded-md border border-line bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
            {...reveal}
            transition={{ ...reveal.transition, delay: index * 0.08 }}
          >
            <pillar.icon className="h-9 w-9 text-copper" />
            <h3 className="mt-7 text-2xl font-semibold text-ink">{pillar.title}</h3>
            <p className="mt-3 leading-7 text-stone">{pillar.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export function About() {
  const helpItems = [
    'Meer zelfvertrouwen en rust',
    'Richting vinden in je leven of werk',
    'Persoonlijk leiderschap ontwikkelen',
    'Effectiever functioneren in je werk',
    'Leven vanuit wie jij echt bent',
  ]

  return (
    <section className="bg-paper py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]" {...reveal}>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Over Harald Deuze</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-ink">
              Van de plek der moeite naar de plek der vreugde.
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-8 text-stone">
              <p>
                Mijn naam is Harald Deuze. Als coach help ik je om weer regie te nemen over je leven, op een manier die
                bij jou past. Niet door je te vertellen wat je moet doen, maar door samen te ontdekken wat er al in jou
                aanwezig is.
              </p>
              <p>
                Of je nu verlangt naar meer rust, zelfvertrouwen, richting of groei in je werk: je hoeft het niet alleen
                te doen.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-md border border-line bg-white shadow-soft">
            <img
              src={assetUrl('assets/harald-bureau.jpeg')}
              alt="Harald Deuze aan het bureau"
              className="aspect-[4/3] w-full object-cover object-center"
              decoding="async"
            />
          </div>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <motion.aside
            className="rounded-md bg-forest p-7 text-white shadow-soft lg:sticky lg:top-24 lg:self-start"
            {...reveal}
          >
            <p className="font-serif text-3xl leading-tight">Coaching is geen werk voor mij. Het is een roeping.</p>
            <div className="mt-8 grid gap-3">
              {aboutPoints.map((point) => (
                <div key={point.text} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/6 px-4 py-3">
                  <point.icon className="h-5 w-5 shrink-0 text-sage" />
                  <span className="text-sm font-semibold text-white/84">{point.text}</span>
                </div>
              ))}
            </div>
          </motion.aside>

          <div className="space-y-6">
            <motion.article className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9" {...reveal}>
              <h3 className="text-3xl font-semibold text-ink">Mijn reis: van leiderschap naar coaching</h3>
              <div className="mt-6 space-y-5 leading-8 text-stone">
                <p>Mijn reis naar coaching begon niet in een klaslokaal, maar in de praktijk.</p>
                <p>
                  Als commercieel manager kwam ik in aanraking met een personal leadership-programma. Daar ontdekte ik
                  de kracht van coachend leiderschap; en vooral wat er gebeurt als iemand echt gezien en gehoord wordt.
                </p>
                <p>Dat raakte iets in mij.</p>
                <p>
                  Sinds 2020 ben ik als coach betrokken bij Hfftig!, een traject voor jongeren vanuit Stimenz in
                  Apeldoorn. Daar groeide mijn verlangen om mensen te begeleiden in hun ontwikkeling; niet alleen
                  professioneel, maar juist ook persoonlijk.
                </p>
                <p>
                  In 2024 en 2025 heb ik mij verder verdiept en opgeleid tot transformationeel coach practitioner bij
                  CC-Excellence. In 2026 heb ik mij als beroepscoach aangesloten bij de Nederlandse Orde van
                  Beroepscoaches (NOBCO).
                </p>
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.08 }}
            >
              <h3 className="text-3xl font-semibold text-ink">Hoe ik werk</h3>
              <div className="mt-6 space-y-5 leading-8 text-stone">
                <p>Ik coach vanuit vertrouwen, veiligheid en echtheid.</p>
                <p>
                  Als christen vormt mijn geloof de basis van wie ik ben, maar in onze gesprekken sta jij centraal. Jouw
                  verhaal, jouw overtuigingen en jouw proces.
                </p>
                <p>Je hoeft niets te bewijzen of aan te passen. Je mag gewoon komen zoals je bent.</p>
                <p>
                  Mijn rol? Naast je lopen, spiegelen, verdiepen en je helpen om weer helder te zien wat voor jou klopt.
                </p>
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.12 }}
            >
              <h3 className="text-3xl font-semibold text-ink">Wat ik meebreng</h3>
              <div className="mt-6 space-y-5 leading-8 text-stone">
                <p>
                  Naast mijn werk als coach ben ik jaren actief geweest als commercieel directeur. In die wereld heb ik
                  ervaren hoe bepalend persoonlijke groei is voor mensen en organisaties.
                </p>
                <p>Want echte ontwikkeling begint van binnen.</p>
                <p>
                  Ik combineer mijn ervaring uit het bedrijfsleven met mijn werk als coach. Daardoor begrijp ik zowel de
                  druk van presteren als het verlangen naar betekenis en balans en kan ik ook teamcoaching verzorgen.
                </p>
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.16 }}
            >
              <h3 className="text-3xl font-semibold text-ink">Geen quick fixes, maar duurzame groei</h3>
              <div className="mt-6 space-y-5 leading-8 text-stone">
                <p>Als marathonloper weet ik: echte verandering kost tijd.</p>
                <p>
                  Geen snelle oplossingen of oppervlakkige inzichten, maar stap voor stap bouwen aan iets dat blijft.
                  Met focus, toewijding en een heldere richting.
                </p>
                <p>
                  Samen kijken we naar waar jij nu staat en waar je naartoe wilt. En vervolgens zetten we concrete,
                  haalbare stappen.
                </p>
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-forest/10 bg-forest p-7 text-white shadow-soft sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.2 }}
            >
              <h3 className="text-3xl font-semibold">Waar ik je bij help</h3>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {helpItems.map((item) => (
                  <div key={item} className="flex gap-3 rounded-md border border-white/10 bg-white/6 px-4 py-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                    <span className="leading-6 text-white/84">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-white/12 pt-7">
                <h4 className="text-2xl font-semibold">Klaar om de volgende stap te zetten?</h4>
                <p className="mt-4 leading-8 text-white/72">
                  Misschien voel je dat het tijd is voor verandering. Dat je niet wilt blijven waar je nu bent. Dan
                  nodig ik je uit. Ga je met mij op reis?
                </p>
                <Link
                  to="/contact"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-md bg-copper px-5 py-3 text-sm font-semibold text-white transition hover:bg-copperDark"
                >
                  Neem contact op
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  const signals = [
    'steeds vermoeider raakt of tegen een burn-out aan zit',
    'jezelf bent kwijtgeraakt en twijfelt aan wie je bent',
    'moeite hebt met grenzen stellen of voor jezelf opkomen',
    'vastloopt in patronen die je niet meer helpen',
  ]

  const expectations = [
    'inzicht te krijgen in wat er echt speelt',
    'je zelfbeeld te versterken en weer vertrouwen te voelen',
    'signalen van stress en burn-out te herkennen en serieus te nemen',
    'patronen te doorbreken die je energie kosten',
    'keuzes te maken die passen bij wie jij bent',
  ]

  const questions = [
    'Ik voel me opgebrand of overbelast; hoe kom ik hieruit?',
    'Hoe voorkom ik dat ik richting een burn-out ga? Of ben ik daar al?',
    'Waarom twijfel ik zo vaak aan mezelf en hoe verander ik dat?',
    'Hoe ontwikkel ik een sterker en gezonder zelfbeeld?',
    'Hoe ga ik om met veranderingen en vind ik mijn plek?',
    'Hoe doorbreek ik patronen die me blijven tegenhouden?',
    'Hoe stel ik grenzen zonder mezelf te verliezen?',
    'Hoe krijg ik weer grip op mijn werk en energie?',
  ]

  return (
    <section className="bg-paper py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div className="lg:sticky lg:top-24" {...reveal}>
            <div className="overflow-hidden rounded-md border border-line bg-white shadow-soft">
              <img
                src={assetUrl('assets/praktijk-1024x576.jpg')}
                alt="Coachpraktijk van DEUScoaching"
                className="aspect-[16/10] w-full object-cover"
                decoding="async"
              />
            </div>
            <div className="mt-6 rounded-md bg-forest p-7 text-white shadow-card">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage">Werkwijze</p>
              <p className="mt-4 text-2xl font-semibold leading-tight">Van binnen naar buiten.</p>
              <p className="mt-4 leading-7 text-white/72">
                We vertragen waar nodig, zodat je weer helder gaat zien. Van daaruit zetten we concrete stappen
                vooruit.
              </p>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.article className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9" {...reveal}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Transformissioneel coachen</p>
              <h2 className="mt-4 text-3xl font-semibold text-ink">Veranderen van binnenuit</h2>
              <div className="mt-6 space-y-5 leading-8 text-stone">
                <p>
                  Transformatie betekent veranderen van binnenuit. In de kern gaat coaching over keuzes maken die passen
                  bij wat jij belangrijk vindt, waar je goed in bent en wie je bent als persoon. Dit is een
                  ontdekkingsreis waarin je jezelf beter leert kennen.
                </p>
                <p>
                  Je missie is jouw roeping concreet maken. Het gaat erom dat je gedrag laat zien dat past bij jouw
                  keuzes en waarmee je iets betekent voor anderen. Veel mensen ervaren coaching als een moment om
                  opnieuw naar hun leven te kijken. Dit zorgt ervoor dat je steviger in je schoenen staat en helder weet
                  wat je wilt doen.
                </p>
                <p>
                  DEUScoaching werkt van binnen naar buiten en helpt je om jezelf op een diepere manier te motiveren. Ik
                  sluit aan bij jouw kijk op het leven, maar daag je ook uit om anders te denken en te handelen als dat
                  nodig is.
                </p>
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.08 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Individuele coaching</p>
              <h2 className="mt-4 text-3xl font-semibold text-ink">Jouw vraag is het vertrekpunt</h2>
              <div className="mt-6 space-y-5 leading-8 text-stone">
                <p>
                  In coaching starten we vaak met een concrete vraag. Iets waar je in vastloopt, tegenaan loopt of naar
                  verlangt. Dat kan gaan over je werk, je thuissituatie, je relaties of hoe jij je van binnen voelt.
                </p>
                <p>Misschien merk je dat je:</p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {signals.map((item) => (
                  <div key={item} className="flex gap-3 rounded-md border border-line bg-paper px-4 py-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <span className="text-sm leading-6 text-ink">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 space-y-5 leading-8 text-stone">
                <p>Wat je vraag ook is; ik neem die serieus. Maar al snel wordt duidelijk: alles hangt met elkaar samen.</p>
                <p>
                  Wie jij bent op je werk, ben je ook thuis. De manier waarop je naar jezelf kijkt, beinvloedt hoe je
                  keuzes maakt, hoe je relaties aangaat en hoe je omgaat met druk en verwachtingen.
                </p>
                <p>
                  Daarom kijken we niet alleen naar je vraag, maar naar jou als geheel. Dat maakt coaching niet alleen
                  verdiepend, maar ook duurzaam.
                </p>
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-line bg-white p-7 shadow-card sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.12 }}
            >
              <h2 className="text-3xl font-semibold text-ink">Wat je kunt verwachten</h2>
              <p className="mt-5 leading-8 text-stone">
                Ik werk niet met standaard stappenplannen of snelle oplossingen. In plaats daarvan help ik je om:
              </p>
              <div className="mt-6 grid gap-3">
                {expectations.map((item) => (
                  <div key={item} className="flex gap-3 rounded-md border border-line bg-paper px-4 py-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <span className="leading-6 text-ink">{item}</span>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article
              className="rounded-md border border-forest/10 bg-forest p-7 text-white shadow-soft sm:p-9"
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.16 }}
            >
              <h2 className="text-3xl font-semibold">Voorbeelden van coachvragen</h2>
              <p className="mt-5 leading-8 text-white/72">Misschien herken je jezelf in een van deze vragen:</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {questions.map((question) => (
                  <div key={question} className="rounded-md border border-white/10 bg-white/6 p-4 leading-7 text-white/84">
                    {question}
                  </div>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Rates() {
  const kompasItems = [
    'Een intakegesprek',
    '5 intensieve coachsessies van 1,5 uur',
    'Volledige persoonlijke begeleiding',
    'Ruimte voor reflectie, groei en concrete stappen',
    'Inclusief voorbereiding en nazorg per sessie',
  ]

  return (
    <section className="bg-paper py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader title="Tarieven" align="center">
          Iedere coachvraag is uniek. Tijdens de vrijblijvende intake nemen we de tijd om helder te krijgen wat jij
          nodig hebt en welke vorm van begeleiding daarbij past.
        </SectionHeader>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.article className="rounded-md border border-line bg-white p-7 shadow-card sm:p-8" {...reveal}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Losse coachingssessies</p>
            <h3 className="mt-4 text-2xl font-semibold text-ink">Uurtarief</h3>
            <div className="mt-7 grid gap-4">
              <div className="rounded-md border border-line bg-paper p-5">
                <p className="font-semibold text-ink">Particuliere coaching</p>
                <p className="mt-2 text-3xl font-semibold text-copper">&euro;120,-</p>
                <p className="mt-1 text-sm text-stone">per uur</p>
              </div>
              <div className="rounded-md border border-line bg-paper p-5">
                <p className="font-semibold text-ink">Bedrijfscoaching</p>
                <p className="mt-2 text-3xl font-semibold text-copper">&euro;120,-</p>
                <p className="mt-1 text-sm text-stone">per uur</p>
              </div>
            </div>
            <p className="mt-7 leading-7 text-stone">
              Samen stellen we een plan van aanpak op, inclusief het aantal sessies, de frequentie, het tijdspad en een
              kostenraming. Voor het intakegesprek bereken ik geen kosten. Ik vind het vooral belangrijk dat we
              ontdekken of en hoe we samen aan jouw unieke vraagstuk gaan werken.
            </p>
          </motion.article>

          <motion.article
            className="rounded-md border border-forest/10 bg-forest p-7 text-white shadow-soft sm:p-8"
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.1 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage">All-in traject</p>
            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-3xl font-semibold">Het Kompas-traject</h3>
                <p className="mt-4 max-w-2xl leading-7 text-white/72">
                  Een persoonlijk en verdiepend coachingstraject dat jou helpt om stil te staan, inzicht te krijgen en
                  vervolgens gericht in beweging te komen.
                </p>
              </div>
              <div className="rounded-md bg-white px-5 py-4 text-forest sm:text-right">
                <p className="text-sm font-semibold text-stone">All-in tarief</p>
                <p className="mt-1 text-3xl font-semibold">&euro;750,-</p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {kompasItems.map((item) => (
                <div key={item} className="flex gap-3 rounded-md border border-white/10 bg-white/6 px-4 py-3">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  <span className="text-sm leading-6 text-white/80">{item}</span>
                </div>
              ))}
            </div>

            <p className="mt-8 leading-7 text-white/72">
              Samen onderzoeken we jouw vragen, patronen en doelen. Je krijgt niet alleen inzicht, maar ook praktische
              handvatten om blijvende verandering te realiseren.
            </p>
            <p className="mt-4 leading-7 text-white/72">
              Tijdens een vrijblijvende intake leg ik je graag uit wat je precies kunt verwachten en hoe dit traject
              aansluit bij jouw situatie en wensen.
            </p>
          </motion.article>
        </div>

        <motion.div
          className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.16 }}
        >
          <div className="rounded-md border border-line bg-white p-7 shadow-card sm:p-8">
            <h3 className="text-xl font-semibold text-ink">Prijzen en vergoeding</h3>
            <div className="mt-5 space-y-4 leading-7 text-stone">
              <p>
                Alle genoemde prijzen zijn definitieve prijzen. Ik maak gebruik van de kleineondernemersregeling (KOR),
                waardoor er geen btw wordt berekend.
              </p>
              <p>
                Sommige werkgevers vergoeden de kosten voor coaching in het kader van persoonlijke- of
                talentontwikkeling, of stress- en burn-outpreventie. Neem hiervoor contact op met je werkgever en/of
                Arbo-arts.
              </p>
            </div>
          </div>

          <div className="rounded-md border border-line bg-white p-7 shadow-card sm:p-8">
            <h3 className="text-xl font-semibold text-ink">Voor organisaties en bedrijven</h3>
            <p className="mt-5 leading-7 text-stone">
              Voor bedrijven en organisaties maak ik graag een offerte op maat.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-md bg-copper px-5 py-3 text-sm font-semibold text-white transition hover:bg-copperDark"
            >
              Vraag een offerte aan
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader title="Google recensies">
            Ervaringen van mensen die met Harald hebben opgetrokken in coaching of supervisie.
          </SectionHeader>
          <div className="rounded-md border border-line bg-paper px-6 py-5">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faGoogle} className="h-6 w-6 text-copper" />
              <strong className="text-2xl text-ink">5.0</strong>
              <span className="text-stone">van 5, gebaseerd op 3 recensies</span>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.article
              key={review.name}
              className="rounded-md border border-line bg-paper p-7 transition hover:-translate-y-1 hover:bg-white"
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.08 }}
            >
              <div className="flex gap-1 text-copper" aria-label="5 sterren">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} className="h-5 w-5" />
                ))}
              </div>
              <p className="mt-6 leading-7 text-stone">"{review.text}"</p>
              <p className="mt-6 font-semibold text-ink">{review.name}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Metaphors() {
  const cloudParagraphs = [
    'Ik loop de eerste etappes van het Pieterpad. Vanuit Pieterburen ga ik onderweg naar de Pietersberg. Terwijl ik daar loop, ergens tussen het riet van het Reitdiep en de verre horizon van Groningen, kijk ik omhoog naar de lucht. De wind drijft wolken voorbij in grillige patronen: prachtige zware, donkere luchten waarachter soms, heel even, een zonnestraal doorbrak. Fel, warm, kortstondig. Het is zo\'n dag waarop de hemel voortdurend van gedaante wisselt. Geen moment hetzelfde, en juist daarin schuilt haar schoonheid.',
    'Ik besef me dat die Hollandse luchten, met hun donker en licht, eigenlijk het leven zelf weerspiegelen. Een lucht die altijd blauw zou zijn, zou al snel vervelen. De wolken, hoe dreigend ze soms ook lijken, geven diepte, spanning en betekenis. Ze maken de hemel levend. En net als in de lucht horen ook in ons leven die donkere wolken erbij. Ze kondigen soms een regenbui aan, maar juist die regen is het die de aarde vruchtbaar maakt.',
    'Al wandelend denk ik aan de keuzes die we hebben wanneer de lucht betrekt. Soms trekken we een regenjas aan, soms zoeken we beschutting, en soms lopen we juist recht de bui in, omdat er iets in ons zegt dat het goed is om nat te worden. Om het leven te voelen zoals het is. Want zelfs de regen hoort bij de wandeling.',
    'Op een bankje langs het Reitdiep houd ik stil. Voor me kleurde de lucht in tinten van staalgrijs en goud. En daar, als een zachte belofte, verschijnt een regenboog. Even zit ik daar, nog in mijn T-shirt, in stilte, en voel de koelte van de lucht in oktober en het licht van de zon tegelijk. Een paar minuten later begint het te regenen, natuurlijk. Maar ik kan alleen maar glimlachen, want ik weet: zonder regen geen regenboog.',
    'De regenboog zelf is een wonderlijk iets. Hij verschijnt alleen als zon en regen elkaar ontmoeten. Licht en water, samen. Juist het contrast brengt kleur voort. Zo is het ook met ons leven: de momenten van verdriet en van vreugde, van donker en van licht, bestaan niet los van elkaar. Ze vormen samen de volle rijkdom van wat het is om mens te zijn.',
    'En dus denk ik daar, in de wind van Groningen: misschien hoeven we de donkere wolken niet te verjagen. Misschien mogen we ze juist verwelkomen als deel van het grotere geheel. Want achter elke wolk schijnt de zon, zelfs als we haar even niet zien. En soms, als we blijven wandelen, stap voor stap, door regen en zonneschijn, dan verschijnt er iets onverwacht moois aan de horizon: een teken van hoop, een herinnering dat alles verbonden is.',
    'Wat we mogen leren is leven met de seizoenen, leren leven met de (weers)omstandigheden. De seizoenen zijn er, de omstandigheden zijn er. Daar hebben wij geen invloed op. Hoe wij door die seizoenen gaan, hoe wij ons aanpassen aan de (weers)omstandigheden; dat is waar onze uitdaging zit.',
  ]

  const pruningParagraphs = [
    'Het is een herfstdag, late herfst. De ochtend scherp en koud, het gras nog wit van de nacht. Het is tijd om te snoeien, tijd om de tuin klaar te maken voor de winter. Achter het huis staan twee leilindes, twee trouwe wachters die al jaren ieder seizoen met ons meeleven. Vandaag worden ze teruggesnoeid. Klaargemaakt om te rusten, om de kou te verdragen, om in stilte krachten te verzamelen voor het voorjaar dat weer komt.',
    'Terwijl ik de takken wegknip, valt de metafoor bijna vanzelf in mijn gedachten. Het snoeien als beeld voor het leven. Hoe, wanneer een seizoen voorbij is, ook wij terug mogen knippen wat te lang gegroeid is. Oude takken weg. Het stevige gestel weer zichtbaar maken. Terug naar de basis, ruimte creeren. Hoe we soms door het kale, gure seizoen heen moeten voordat er weer knoppen durven te verschijnen. En in de lente, na het verlies, na het opruimen, kan er opnieuw worden uitgelopen, kan er nieuw blad komen, nieuwe vrucht, nieuwe bloei.',
    'Hoe dat snoeien ook een klus kan zijn die je uitstelt. Omdat je er geen zin in hebt, omdat de waan van de dag je voortdrijft en je er niet aan toe komt, omdat het je te veel moeite kost. En dan kan het zomaar zijn dat er scheefgroei ontstaat. Dat de boom niet groeit zoals ze bedoeld is. Nieuwe scheuten zet op te dunne takken.',
    'Terwijl ik daarover mijmer, tref ik hoog in de top een klein vogelnest. Kunstig gevlochten, stevig verankerd tussen de takken. Het heeft warmte gedragen, heeft bescherming geboden. Hier zijn jonge vogeltjes groot geworden, en nu is het leeg. Verlaten. Het mag worden verwijderd. Het heeft zijn doel gediend.',
    'Dat brengt me bij een verdieping van deze metafoor. Want tijdens het snoeien van het leven stuiten we soms op dingen die ons dierbaar waren. Herinneringen, overtuigingen, verhalen die we zorgvuldig in elkaar hebben gevlochten. Dingen die ons gediend hebben, die ons hebben beschermd, die heilig leken. Dingen die pijn doen om weg te halen. Dingen waar je je nog aan vast wilt houden, misschien wel moet houden, maar toch niet kunt bewaren als je wilt dat er ruimte komt voor iets nieuws.',
    'Want wil je dat er nieuwe groei ontstaat, dat het licht weer bij je kan, dan moeten de oude takken weg. Dan moet zelfs het nestje, hoe waardevol ook, worden losgelaten.',
    'Als alles gesnoeid is, staan de bomen kaal en helder in het licht. Klaar voor het winterseizoen. Klaar om te wachten. Klaar om, zodra de wereld weer opwarmt, opnieuw te bloeien.',
    'Maar snoeien alleen is niet genoeg. Snoeien is slechts het wegsnijden van wat je niet meer nodig hebt. Daarna begint de volgende klus: het opruimen. De takken die overal verspreid liggen, waar je over kunt struikelen, die je blijven herinneren aan wat weg is, die mogen worden afgevoerd. De bladeren weggehaald. De grond geveegd. Het mag schoon worden, open, licht. Er mag ruimte worden gecreeerd. Ruimte voor een nieuw seizoen.',
    'Zo raakte deze metafoor me, tussen het ritme van de schaar en het knisperen van bevroren gras. Hoe mooi het is dat we door seizoenen gaan. En hoe pijnlijk het soms is om te snoeien wanneer een seizoen voorbij is. Maar ook hoe noodzakelijk: om ruimte te maken, lucht en helderheid te scheppen. Zodat nieuwe groei zich kan aandienen, stil, voorzichtig, maar onvermijdelijk.',
  ]

  return (
    <section className="bg-paper py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div className="mx-auto max-w-3xl text-center" {...reveal}>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Metafoor</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink">Beelden die een laag dieper kijken.</h2>
          <div className="mt-7 space-y-5 text-lg leading-8 text-stone">
            <p>
              In mijn werk als coach maak ik graag gebruik van metaforen. Beelden zeggen vaak zoveel meer dan woorden
              alleen. Een verhaal kan iets herkenbaar maken, een gevoel verwoorden dat moeilijk te vatten is, of een
              nieuw perspectief openen.
            </p>
            <p>
              Metaforen helpen mij, en soms ook mijn coachees, om een laag dieper te kijken. Ze brengen beweging in
              gedachten die vastzitten, of werpen net dat andere licht op een vraagstuk waardoor iets ineens helder
              wordt.
            </p>
            <p>
              Een aantal van die metaforen vind je hier. Misschien herken je er iets van jezelf in. Misschien geven ze
              je een indruk van hoe ik kijk, denk en werk. Hoe dan ook: ze zijn er. Welkom om te lezen.
            </p>
          </div>
        </motion.div>

        <div className="mt-16 space-y-12">
          <motion.article className="overflow-hidden rounded-md border border-line bg-white shadow-soft" {...reveal}>
            <img
              src={assetUrl('assets/achter-de-wolke.jpg')}
              alt="Wolken boven een pad langs het Reitdiep"
              className="aspect-[16/7] w-full object-cover"
              decoding="async"
            />
            <div className="grid gap-10 p-7 sm:p-9 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Achter de wolken</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight text-ink">Zonder regen geen regenboog.</h3>
              </div>
              <div className="space-y-5 leading-8 text-stone">
                {cloudParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.article>

          <motion.article
            className="rounded-md border border-line bg-white p-7 shadow-soft sm:p-9"
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.08 }}
          >
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">Snoeien</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight text-ink">
                  Oude takken weg. Ruimte voor een nieuw seizoen.
                </h3>
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <img
                    src={assetUrl('assets/snoeien-nest.jpeg')}
                    alt="Een leeg vogelnest tussen gesnoeide takken"
                    className="aspect-[4/5] w-full rounded-md object-cover"
                    decoding="async"
                  />
                  <img
                    src={assetUrl('assets/snoeien-schaar.jpeg')}
                    alt="Snoeischaar tussen takken"
                    className="aspect-[4/5] w-full rounded-md object-cover"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="space-y-5 leading-8 text-stone">
                {pruningParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...reveal}>
          <SectionHeader title="Contact">
            Stel een vraag of maak een afspraak voor een vrijblijvende kennismaking in Ugchelen, Apeldoorn.
          </SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            {contactItems.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-copper">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="mt-2 block font-semibold text-ink hover:text-copper">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 font-semibold text-ink">{item.value}</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-forest text-white transition hover:bg-copper"
                aria-label={link.label}
              >
                <FontAwesomeIcon icon={link.label === 'Instagram' ? faInstagram : faLinkedinIn} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>
        <motion.form
          onSubmit={handleSubmit}
          className="rounded-md border border-line bg-paper p-6 shadow-card sm:p-8"
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.12 }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Naam
              <input
                name="naam"
                required
                className="h-12 rounded-md border border-line bg-white px-4 text-base font-normal outline-none transition focus:border-copper"
                autoComplete="name"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Emailadres
              <input
                name="email"
                type="email"
                required
                className="h-12 rounded-md border border-line bg-white px-4 text-base font-normal outline-none transition focus:border-copper"
                autoComplete="email"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Telefoonnummer
              <input
                name="telefoon"
                type="tel"
                className="h-12 rounded-md border border-line bg-white px-4 text-base font-normal outline-none transition focus:border-copper"
                autoComplete="tel"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Onderwerp
              <input
                name="onderwerp"
                required
                className="h-12 rounded-md border border-line bg-white px-4 text-base font-normal outline-none transition focus:border-copper"
              />
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-semibold text-ink">
            Bericht
            <textarea
              name="bericht"
              required
              rows="7"
              placeholder="Het is handig om me in dit bericht ook te vertellen wanneer ik je het beste kan bereiken."
              className="resize-none rounded-md border border-line bg-white px-4 py-3 text-base font-normal leading-7 outline-none transition focus:border-copper"
            />
          </label>
          <button
            type="submit"
            className="mt-6 inline-flex rounded-md bg-copper px-6 py-4 text-sm font-semibold text-white transition hover:bg-copperDark"
          >
            Verstuur bericht
          </button>
          {sent && (
            <p className="mt-4 rounded-md border border-sage bg-white px-4 py-3 text-sm font-semibold text-ink">
              Dank je, je bericht staat klaar. Koppel dit formulier later aan je mail- of formulierbackend om echt te
              verzenden.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
