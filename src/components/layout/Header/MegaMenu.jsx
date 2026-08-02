import { ArrowRight } from 'lucide-react'
import { megaMenuItems } from '../../../data/navigation'
import styles from './Header.module.css'

function MegaMenu({ isOpen, onMouseEnter, onMouseLeave }) {
  return (
    <div
      id="solutions-mega-menu"
      className={`${styles.megaMenu} ${isOpen ? styles.megaMenuOpen : ''}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-hidden={!isOpen}
    >
      <div className={styles.megaGrid}>
        {megaMenuItems.map((item) => {
          const Icon = item.icon

          return (
            <a className={styles.megaItem} href={item.href} key={item.title}>
              <span className={styles.megaIcon}>
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className={styles.megaCopy}>
                <span className={styles.megaTitle}>
                  {item.title}
                  {item.featured ? <ArrowRight size={15} aria-hidden="true" /> : null}
                </span>
                <span className={styles.megaDescription}>{item.description}</span>
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
}

export default MegaMenu
