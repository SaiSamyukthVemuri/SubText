import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.slice(2)
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-surface-border py-3'
          : 'bg-transparent py-5'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <Link
          to="/"
          className="font-heading text-2xl font-bold text-text-white no-underline tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Subtext
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.href.startsWith('/#') ? (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-text-muted hover:text-text-white text-sm font-medium no-underline transition-colors duration-200"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="text-text-muted hover:text-text-white text-sm font-medium no-underline transition-colors duration-200"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
              </Link>
            )
          )}
          <Link
            to="/scan"
            className="bg-accent hover:bg-accent-hover text-primary font-semibold text-sm px-5 py-2.5 no-underline transition-colors duration-200"
            style={{
              borderRadius: '8px',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Scan a Company
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-text-white bg-transparent border-none cursor-pointer p-2"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 right-0 w-[280px] h-screen bg-surface border-l border-surface-border flex flex-col pt-20 px-6 md:hidden"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 text-text-white bg-transparent border-none cursor-pointer p-2"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-text-muted hover:text-text-white text-lg font-medium no-underline py-3 border-b border-surface-border transition-colors duration-200"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/scan"
              className="mt-6 bg-accent hover:bg-accent-hover text-primary font-semibold text-base px-5 py-3 no-underline text-center transition-colors duration-200"
              style={{
                borderRadius: '8px',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Scan a Company
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </nav>
  )
}
