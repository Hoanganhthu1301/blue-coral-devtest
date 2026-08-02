import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, HandHeart, ShoppingBag, Utensils } from 'lucide-react'
import { solutions } from '../../../data/solutions'
import SolutionTabs from './SolutionTabs'
import SolutionContent from './SolutionContent'
import styles from './Solutions.module.css'

const categoryIcons = {
  food: Utensils,
  retail: ShoppingBag,
  service: HandHeart,
}

function getDefaultPanelState(solution) {
  return {
    featuredId: solution.featured.id,
    listIds: solution.items.map((item) => item.id),
  }
}

function Solutions() {
  const [activeId, setActiveId] = useState(solutions[0].id)
  const [panelState, setPanelState] = useState(() => getDefaultPanelState(solutions[0]))
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const categoryDockRef = useRef(null)

  const activeSolution = useMemo(
    () => solutions.find((solution) => solution.id === activeId) || solutions[0],
    [activeId],
  )

  const allItems = useMemo(
    () => [activeSolution.featured, ...activeSolution.items],
    [activeSolution],
  )

  const featuredItem = allItems.find((item) => item.id === panelState.featuredId) || activeSolution.featured
  const listItems = panelState.listIds.map((id) => allItems.find((item) => item.id === id)).filter(Boolean)
  const ActiveCategoryIcon = categoryIcons[activeSolution.id] || Utensils

  useEffect(() => {
    if (!isCategoryOpen) {
      return undefined
    }

    const handlePointerDown = (event) => {
      if (!categoryDockRef.current?.contains(event.target)) {
        setIsCategoryOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isCategoryOpen])

  function handleTabChange(nextId) {
    const nextSolution = solutions.find((solution) => solution.id === nextId) || solutions[0]
    setActiveId(nextSolution.id)
    setPanelState(getDefaultPanelState(nextSolution))
    setIsCategoryOpen(false)
  }

  function handleSelectItem(item) {
    setPanelState((current) => {
      if (current.featuredId === item.id) {
        return current
      }

      return {
        featuredId: item.id,
        listIds: [current.featuredId, ...current.listIds.filter((id) => id !== item.id)],
      }
    })
  }

  function handleMobileItemChange(itemId) {
    const nextFeatured = allItems.find((item) => item.id === itemId)

    if (!nextFeatured) {
      return
    }

    setPanelState({
      featuredId: nextFeatured.id,
      listIds: allItems.filter((item) => item.id !== nextFeatured.id).map((item) => item.id),
    })
  }

  return (
    <section className={styles.solutions} id="solutions" aria-labelledby="solutions-title">
      <div className={styles.sectionHeader}>
        <div className={styles.sectionBadge}>LONG SUBTITLE</div>
        <h2 className={styles.sectionTitle} id="solutions-title">
          Everything You Need
        </h2>
        <p className={styles.sectionDescription}>
          Improve speed of service, boost kitchen efficiency, and drive repeat business with a restaurant management
          solution that offers everything you need to maximize profits and offer an unparalleled guest experience – all
          in one place.
        </p>
      </div>

      <div className={styles.sectionPanelWrap}>
        <SolutionContent
          solution={activeSolution}
          featuredItem={featuredItem}
          listItems={listItems}
          onSelectItem={handleSelectItem}
          mobileCategoryDock={
            <div className={styles.mobileCategoryDock} ref={categoryDockRef}>
              <button
                className={styles.mobileCategoryButton}
                type="button"
                aria-expanded={isCategoryOpen}
                aria-controls="mobile-category-menu"
                onClick={() => setIsCategoryOpen((current) => !current)}
              >
                <span className={styles.mobileCategoryIcon}>
                  <ActiveCategoryIcon size={18} strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span>{activeSolution.label}</span>
                {activeSolution.tag ? <span className={styles.mobileNewBadge}>{activeSolution.tag}</span> : null}
                <ChevronDown className={styles.mobileCategoryChevron} size={22} aria-hidden="true" />
              </button>

              {isCategoryOpen ? (
                <div className={styles.mobileCategoryMenu} id="mobile-category-menu">
                  {solutions.map((solution) => (
                    <button
                      className={`${styles.mobileCategoryOption} ${
                        solution.id === activeId ? styles.mobileCategoryOptionActive : ''
                      }`}
                      type="button"
                      key={solution.id}
                      onClick={() => handleTabChange(solution.id)}
                    >
                      <span>{solution.label}</span>
                      {solution.tag ? <span className={styles.mobileNewBadge}>{solution.tag}</span> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          }
          mobileSelectors={
            <div className={styles.mobileSelectors}>
              <label className={`${styles.mobileSelectField} ${styles.mobileItemSelect}`}>
                <span className="visually-hidden">Chọn mô hình kinh doanh</span>
                <select value={featuredItem.id} onChange={(event) => handleMobileItemChange(event.target.value)}>
                  {allItems.map((item) => (
                    <option value={item.id} key={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          }
          tabs={<SolutionTabs solutions={solutions} activeId={activeId} onChange={handleTabChange} />}
        />
      </div>
    </section>
  )
}

export default Solutions
