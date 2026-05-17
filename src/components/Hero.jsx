import { ArrowRightIcon, CheckCircleIcon, StarIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assets'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#10241f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(180,120,70,0.12),transparent_32%),radial-gradient(circle_at_26%_72%,rgba(184,199,169,0.06),transparent_30%),linear-gradient(145deg,#07110f_0%,#0d1d19_48%,#10241f_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/24 to-transparent" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.68fr)] lg:gap-20 lg:pb-24 lg:pt-28">
        <motion.div
          className="relative z-10 max-w-[38rem] text-left"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h1
            className="max-w-[36rem] text-[2.55rem] font-semibold leading-[1.06] text-white sm:text-5xl md:text-[3.65rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Vind weer rust, richting en vertrouwen in jezelf.
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[34rem] text-lg leading-8 text-white/76"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            Persoonlijke coaching in Apeldoorn voor mensen die vastlopen in stress, onzekerheid of levensvragen.
            Praktisch, eerlijk en doelgericht.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-copper px-5 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-copperDark"
            >
              Plan een intake
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              to="/tarieven"
              className="inline-flex items-center justify-center rounded-md border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/8"
            >
              Bekijk tarieven
            </Link>
          </motion.div>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-white/72 sm:text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.48, duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2">
              <CheckCircleIcon className="h-4 w-4 text-sage" />
              NOBCO gecertificeerd
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2">
              <StarIcon className="h-4 w-4 text-sage" />
              Google waardering 5.0
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-10 lg:justify-self-end"
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-5 rounded-[28px] bg-[radial-gradient(circle_at_52%_42%,rgba(180,120,70,0.18),transparent_70%)] blur-[40px]" />
          <div className="absolute -inset-4 rounded-[28px] bg-black/10" />
          <div className="relative overflow-hidden rounded-[24px] border border-white/12 bg-white/8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <img
              src={assetUrl('assets/harald-hero.jpg')}
              alt="Harald Deuze in de coachpraktijk"
              className="aspect-[4/5] w-full object-cover object-[42%_center] contrast-[1.03] saturate-[1.02] sm:aspect-[16/10] lg:h-[min(56svh,540px)] lg:w-[min(39vw,500px)] lg:max-w-[500px]"
              decoding="async"
              fetchPriority="high"
              sizes="(min-width: 1024px) 39vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
