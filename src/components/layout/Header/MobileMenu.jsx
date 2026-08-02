import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowRight,
  ChartNoAxesCombined,
  ChevronDown,
  Coffee,
  MonitorSmartphone,
  QrCode,
  ReceiptText,
  Utensils,
  X,
} from 'lucide-react'
import Logo from '../../common/Logo/Logo'
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock'
import styles from './Header.module.css'

const mobileSolutionItems = [
  {
    title: 'Quản lý nhà hàng',
    description: 'Điều phối order, bàn và bếp trên một nền tảng.',
    href: '#restaurant',
    icon: Utensils,
  },
  {
    title: 'Quán cà phê',
    description: 'Tăng tốc bán hàng tại quầy, mang đi và giao tận nơi.',
    href: '#cafe',
    icon: Coffee,
    featured: true,
  },
  {
    title: 'Menu QR',
    description: 'Khách tự xem món, gọi món và thanh toán nhanh.',
    href: '#qr-menu',
    icon: QrCode,
  },
  {
    title: 'Báo cáo doanh thu',
    description: 'Theo dõi hiệu quả vận hành theo thời gian thực.',
    href: '#reporting',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Thiết bị bán hàng',
    description: 'Kết nối máy in, màn hình bếp và thiết bị thu ngân.',
    href: '#hardware',
    icon: MonitorSmartphone,
  },
  {
    title: 'Hóa đơn điện tử',
    description: 'Tạo và quản lý hóa đơn rõ ràng cho từng giao dịch.',
    href: '#receipt',
    icon: ReceiptText,
  },
]

const mobileNavigationItems = [
  { label: 'Thiết bị', href: '#devices' },
  { label: 'Bảng giá', href: '#pricing' },
  { label: 'Hỗ trợ', href: '#support' },
]

function MobileMenu({ isOpen, onClose }) {
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false)
  useBodyScrollLock(isOpen)

  useEffect(() => {
    if (isOpen) {
      setIsMobileSolutionsOpen(false)
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return createPortal(
    <div
      className={styles.mobileMenuOverlay}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu điều hướng"
    >
      <div className={styles.mobileMenuTop}>
        <Logo size="small" className={styles.mobileMenuLogo} onClick={onClose} />

        <button className={styles.mobileMenuClose} type="button" aria-label="Đóng menu" onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.mobileMenuContent}>
        <nav className={styles.mobileNavigation} aria-label="Menu mobile">
          <button
            type="button"
            className={styles.mobileAccordionButton}
            onClick={() => setIsMobileSolutionsOpen((current) => !current)}
            aria-expanded={isMobileSolutionsOpen}
            aria-controls="mobile-solutions-menu"
          >
            <span>Giải pháp</span>
            <ChevronDown
              className={`${styles.mobileAccordionIcon} ${
                isMobileSolutionsOpen ? styles.mobileAccordionIconOpen : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {isMobileSolutionsOpen && (
            <div id="mobile-solutions-menu" className={styles.mobileSolutionList}>
              {mobileSolutionItems.map((item) => {
                const Icon = item.icon

                return (
                  <a className={styles.mobileSolutionItem} href={item.href} key={item.title} onClick={onClose}>
                    <span className={styles.mobileSolutionIcon}>
                      <Icon aria-hidden="true" />
                    </span>

                    <span className={styles.mobileSolutionText}>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>

                    {item.featured ? (
                      <span className={styles.mobileSolutionArrow} aria-hidden="true">
                        <ArrowRight size={18} />
                      </span>
                    ) : null}
                  </a>
                )
              })}
            </div>
          )}

          {mobileNavigationItems.map((item) => (
            <a href={item.href} key={item.label} onClick={onClose}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.mobileMenuActions}>
          <button className={styles.mobileLoginButton} type="button">
            Đăng nhập
          </button>
          <button className={styles.mobileFreeButton} type="button">
            Sử dụng miễn phí →
          </button>
        </div>
      </div>

      <span className={styles.mobileMenuDecoration} aria-hidden="true" />
    </div>,
    document.body,
  )
}

export default MobileMenu
