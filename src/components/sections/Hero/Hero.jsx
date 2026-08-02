import { useCallback, useEffect, useState } from 'react'
import Button from '../../common/Button/Button'
import { heroSlides } from '../../../data/heroSlides'
import styles from './Hero.module.css'

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const currentSlide = heroSlides[activeSlide]

  const goToSlide = useCallback((index) => {
    setActiveSlide(index)
  }, [])

  useEffect(() => {
    if (isPaused) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [activeSlide, isPaused])

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Giới thiệu giải pháp QTable"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.heroCard} style={{ '--hero-background': `url(${currentSlide.background})` }}>
        <div className={`${styles.copy} ${styles.slideContent}`} key={`copy-${currentSlide.id}`} aria-live="polite">
          <a className={styles.heroLogo} href="/" aria-label="QTable - Trang chủ">
            <img src={currentSlide.logo} alt="QTable" />
          </a>
          <h1 id="hero-title">
            {currentSlide.titleLineOne}
            <br />
            {currentSlide.titleLineTwo}
          </h1>
          <p>{currentSlide.description}</p>
          <Button className={styles.cta} variant="dark">
            {currentSlide.buttonLabel}
          </Button>
        </div>

        <div className={styles.visual} key={`visual-${currentSlide.id}`}>
          <img className={styles.visualImage} src={currentSlide.image} alt={currentSlide.imageAlt} />
        </div>
      </div>

      <div className={styles.indicators} role="tablist" aria-label="Hero slides">
        {heroSlides.map((slide, index) => (
          <button
            className={`${styles.indicator} ${index === activeSlide ? styles.activeIndicator : ''}`}
            type="button"
            role="tab"
            aria-selected={index === activeSlide}
            aria-current={index === activeSlide ? 'true' : undefined}
            aria-label={`Chuyển đến slide ${index + 1}`}
            key={slide.id}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
