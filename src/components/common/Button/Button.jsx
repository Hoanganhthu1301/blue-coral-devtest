import { ArrowRight } from 'lucide-react'
import styles from './Button.module.css'

const variantClass = {
  primary: styles.primary,
  secondary: styles.secondary,
  dark: styles.dark,
}

function Button({ children, variant = 'primary', className = '', icon = true, ...props }) {
  return (
    <button className={`${styles.button} ${variantClass[variant]} ${className}`} type="button" {...props}>
      <span>{children}</span>
      {icon ? <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" /> : null}
    </button>
  )
}

export default Button
