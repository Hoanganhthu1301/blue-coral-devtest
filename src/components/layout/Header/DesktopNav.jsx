import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Button from '../../common/Button/Button'
import { navigationItems } from '../../../data/navigation'
import MegaMenu from './MegaMenu'
import styles from './Header.module.css'

function DesktopNav() {
  const [isMegaOpen, setIsMegaOpen] = useState(false)
  const closeTimer = useRef(null)

  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    setIsMegaOpen(true)
  }

  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setIsMegaOpen(false), 120)
  }

  const toggleMega = () => {
    window.clearTimeout(closeTimer.current)
    setIsMegaOpen((current) => !current)
  }

  return (
    <div className={styles.desktopNav}>
      <nav className={styles.nav} aria-label="Điều hướng chính">
        {navigationItems.map((item) =>
          item.hasMegaMenu ? (
            <div
              className={styles.navItemWithMenu}
              key={item.label}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
            >
              <button
                className={styles.navButton}
                type="button"
                aria-expanded={isMegaOpen}
                aria-controls="solutions-mega-menu"
                onClick={toggleMega}
              >
                <span>{item.label}</span>
                <ChevronDown size={13} aria-hidden="true" className={isMegaOpen ? styles.chevronOpen : ''} />
              </button>
              <MegaMenu isOpen={isMegaOpen} onMouseEnter={openMega} onMouseLeave={scheduleClose} />
            </div>
          ) : (
            <a className={styles.navLink} href={item.href} key={item.label}>
              {item.label}
            </a>
          ),
        )}
      </nav>

      <div className={styles.actions} aria-label="Tài khoản">
        <Button variant="secondary" icon={false}>Đăng nhập</Button>
        <Button variant="primary">Sử dụng miễn phí</Button>
      </div>
    </div>
  )
}

export default DesktopNav
