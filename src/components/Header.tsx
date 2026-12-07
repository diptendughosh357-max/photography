import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { mainNavigation } from '../data/site'
import { Brand } from './Brand'

export function Header() {
  const [menu, setMenu] = useState({ open: false, path: '' })
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const menuOpen = menu.open && menu.path === location.pathname
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu({ open: false, path: location.pathname })
      if (event.key === 'Tab' && menuRef.current) {
        const menuLinks = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a[href]'))
        const controls = [closeButtonRef.current, ...menuLinks].filter(Boolean) as HTMLElement[]
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, location.pathname])

  const solid = scrolled || !isHome || menuOpen

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'border-b border-bone/10 bg-basalt/95 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-[4.75rem] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand />

        <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `relative py-3 text-[0.69rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${isActive ? 'text-bone' : 'text-bone/55 hover:text-bone'}`}
            >
              {({ isActive }) => (
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className={`h-1 w-1 rounded-full bg-orange transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  {item.label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setMenu({ open: !menuOpen, path: location.pathname })}
          className="relative z-50 flex h-11 w-11 items-center justify-center border border-bone/20 text-bone transition-colors hover:border-orange hover:text-orange md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            className="fixed inset-0 z-40 flex min-h-dvh flex-col overflow-y-auto bg-basalt px-6 pb-10 pt-28 md:hidden"
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation" className="my-auto">
              <p className="mb-6 text-[0.65rem] uppercase tracking-[0.22em] text-bone/55">Navigate</p>
              <ul>
                {mainNavigation.map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.06, duration: 0.45 }}
                    className="border-b border-bone/10"
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `group flex items-center justify-between py-5 font-display text-5xl ${isActive ? 'text-orange' : 'text-bone'}`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-bone/50 transition-colors group-hover:text-orange" strokeWidth={1.4} />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-10 flex items-end justify-between gap-5 text-xs leading-relaxed text-bone/55">
              <p>Diptendu Ghosh<br />Chinsurah, West Bengal, India</p>
              <Link to="/gallery" className="text-right uppercase tracking-[0.14em] text-bone/75">14 genres</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
