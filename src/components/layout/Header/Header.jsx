import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import Logo from '../../common/Logo/Logo'
import DesktopNav from './DesktopNav'
import MobileMenu from './MobileMenu'
import styles from './Header.module.css'

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isMobileMenuOpen])

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Logo />

        <DesktopNav />

        <button
          className={styles.menuButton}
          type="button"
          aria-controls="mobile-menu"
          aria-label="Mở menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  )
}

export default Header
