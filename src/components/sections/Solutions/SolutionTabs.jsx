import { HandHeart, ShoppingBag, Utensils } from 'lucide-react'
import styles from './Solutions.module.css'

const tabIcons = {
  food: Utensils,
  retail: ShoppingBag,
  service: HandHeart,
}

function SolutionTabs({ solutions, activeId, onChange }) {
  return (
    <div className={styles.solutionTabs} role="tablist" aria-label="Ngành nghề">
      {solutions.map((solution) => {
        const Icon = tabIcons[solution.id] || Utensils

        return (
          <button
            className={`${styles.solutionTab} ${solution.id === activeId ? styles.solutionTabActive : ''}`}
            type="button"
            role="tab"
            aria-selected={solution.id === activeId}
            aria-controls={`solution-panel-${solution.id}`}
            id={`solution-tab-${solution.id}`}
            key={solution.id}
            onClick={() => onChange(solution.id)}
          >
            <Icon size={15} strokeWidth={2.4} aria-hidden="true" />
            <span>{solution.label}</span>
            {solution.tag ? <span className={styles.newBadge}>{solution.tag}</span> : null}
          </button>
        )
      })}
    </div>
  )
}

export default SolutionTabs
