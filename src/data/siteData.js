import {
  AcademicCapIcon,
  ArrowPathRoundedSquareIcon,
  ArrowTrendingUpIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

export const navItems = [
  { label: 'Over Mij', href: '/over-mij' },
  { label: 'Tarieven', href: '/tarieven' },
  { label: 'Hoe werk ik', href: '/hoe-werk-ik' },
  { label: 'Contact', href: '/contact' },
  { label: 'Metaforen', href: '/metaforen' },
]

export const pillars = [
  {
    title: 'Rust in wat schuurt',
    text: 'Samen onderzoeken we waar spanning, werkdruk of onzekerheid vandaan komt, zodat je weer ruimte ervaart.',
    icon: SparklesIcon,
  },
  {
    title: 'Richting in keuzes',
    text: 'Je krijgt taal voor wat belangrijk is, welke patronen terugkomen en welke stap logisch voelt.',
    icon: ArrowTrendingUpIcon,
  },
  {
    title: 'Groei die blijft',
    text: 'Coaching is praktisch, eerlijk en persoonlijk: gericht op verandering die je in je dagelijks leven merkt.',
    icon: ArrowPathRoundedSquareIcon,
  },
]

export const processSteps = [
  {
    title: 'Kennismaken',
    text: 'We starten met een vrijblijvend gesprek. Jij vertelt waar je staat, ik luister en denk mee over de vraag achter de vraag.',
  },
  {
    title: 'Verdiepen',
    text: 'In de sessies kijken we naar patronen, overtuigingen, relaties en keuzes. Zonder standaardroute, wel met focus.',
  },
  {
    title: 'Bewegen',
    text: 'Je vertaalt inzichten naar concrete stappen, zodat de plek der moeite stap voor stap ruimte maakt voor richting.',
  },
]

export const rates = [
  {
    title: 'Vrijblijvende kennismaking',
    price: 'Gratis',
    text: 'Een eerste gesprek om te voelen of er een goede klik is en welke coachvraag centraal staat.',
  },
  {
    title: 'Losse coachsessie',
    price: 'In overleg',
    text: 'Voor persoonlijke groei, burn-outpreventie, stress, identiteit, relaties of professionele ontwikkeling.',
  },
  {
    title: 'Traject op maat',
    price: 'Offerte',
    text: 'Een samenhangend traject met duidelijke doelen, evaluatiemomenten en ruimte voor wat onderweg zichtbaar wordt.',
  },
]

export const reviews = [
  {
    name: 'Rita Hunink',
    text: 'Ik heb Harald leren kennen als een integere, liefdevol en heldere coach. We hebben samen opgetrokken in supervisie en ik kan maar tot een conclusie komen: klaar voor het mooie coachvak met de juiste papieren!',
  },
  {
    name: 'Rombout Langeveld',
    text: 'Met veel dankbaarheid heb ik vijf coachingsessies bij Harald doorlopen. Harald combineert moeiteloos een wetenschappelijk onderbouwde toolkit met authenticiteit, vertrouwen en echte gelijkwaardigheid.',
  },
  {
    name: 'Gerwin Hertgers',
    text: 'Harald is een coach die echt persoonlijk betrokken is. Hij luistert aandachtig en stemt zijn begeleiding af op wie je bent en waar je staat. Dat gaf mij richting, rust en vertrouwen.',
  },
]

export const contactItems = [
  { label: 'Adres', value: 'Markendoel 37, 7339 JA Ugchelen', href: 'https://maps.app.goo.gl/ZdK2tW5LQN35EFmy8' },
  { label: 'E-mail', value: 'harald@deuscoaching.nl', href: 'mailto:harald@deuscoaching.nl' },
  { label: 'Telefoon', value: '+31 6 27 96 55 71', href: 'tel:+31627965571' },
  { label: 'KvK', value: '42038448' },
  { label: 'Bank', value: 'NL 97 RABO 0173 4097 68' },
]

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/deus_coaching/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/106250077/' },
]

export const aboutPoints = [
  { text: 'Transformissioneel coach', icon: AcademicCapIcon },
  { text: 'NOBCO gecertificeerd', icon: CheckCircleIcon },
  { text: 'Persoonlijk, eerlijk en doelgericht', icon: ChatBubbleLeftRightIcon },
  { text: 'Coachpraktijk in Ugchelen, Apeldoorn', icon: MapIcon },
]
