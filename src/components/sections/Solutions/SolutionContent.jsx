import styles from './Solutions.module.css'

function SolutionContent({ solution, featuredItem, listItems, onSelectItem, mobileCategoryDock, mobileSelectors, tabs }) {
  return (
    <div
      className={styles.solutionPanel}
      role="tabpanel"
      id={`solution-panel-${solution.id}`}
      aria-labelledby={`solution-tab-${solution.id}`}
    >
      <span className={styles.panelGlow} aria-hidden="true" />
      <div className={styles.tabsDock}>{tabs}</div>
      {mobileCategoryDock}

      <div className={styles.panelInner}>
        <article className={styles.panelLeft}>
          <span className={styles.leftAccent} aria-hidden="true" />
          {mobileSelectors}

          <div className={styles.mainInfo} key={`${solution.id}-${featuredItem.id}`}>
            <h3 className={styles.mainTitle}>{featuredItem.title}</h3>
            <p className={styles.mainDescription}>{featuredItem.description}</p>
          </div>

          <ul className={styles.itemList} aria-label={`Danh sách mô hình ${solution.label}`}>
            {listItems.map((item) => (
              <li className={styles.itemRow} key={item.id}>
                <button className={styles.itemButton} type="button" onClick={() => onSelectItem(item)}>
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </article>

        <div className={styles.panelRight}>
          <div className={styles.whitePreviewBox} aria-label={`Khung preview ${featuredItem.title}`} />
        </div>
      </div>
    </div>
  )
}

export default SolutionContent
