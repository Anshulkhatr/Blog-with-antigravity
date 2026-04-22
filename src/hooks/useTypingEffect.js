import { useState, useEffect } from 'react'

export const useTypingEffect = (text, speed = 100) => {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index))
      index++
      if (index === text.length) {
        clearInterval(timer)
      }
    }, speed)

    return () => clearInterval(timer)
  }, [text, speed])

  return displayedText
}
