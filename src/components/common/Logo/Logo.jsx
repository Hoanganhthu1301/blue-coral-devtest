import logo from '../../../assets/images/Logo-v2.png'
import styles from './Logo.module.css'

function Logo({ size = 'default', className = '', onClick }) {
  return (
    <a className={`${styles.logo} ${styles[size]} ${className}`} href="/" aria-label="QTable - Trang chủ" onClick={onClick}>
      <img src={logo} alt="QTable" />
    </a>
  )
}

export default Logo
