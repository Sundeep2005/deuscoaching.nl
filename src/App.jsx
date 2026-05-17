import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { MetaphorsPage } from './pages/MetaphorsPage'
import { ProcessPage } from './pages/ProcessPage'
import { RatesPage } from './pages/RatesPage'

function App() {
  const location = useLocation()
  const { pathname } = location

  return (
    <>
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/over-mij" element={<AboutPage />} />
              <Route path="/tarieven" element={<RatesPage />} />
              <Route path="/hoe-werk-ik" element={<ProcessPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/metaforen" element={<MetaphorsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}

export default App
