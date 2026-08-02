import { useEffect } from 'react'

export function useBodyScrollLock(isLocked) {
  useEffect(() => {
    document.body.classList.toggle('scrollLocked', isLocked)

    return () => {
      document.body.classList.remove('scrollLocked')
    }
  }, [isLocked])
}
