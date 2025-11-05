"use client"

import { useState, useEffect } from "react"

interface TypingTextProps {
  phrases: string[]
  className?: string
  typingSpeed?: number
  deletingSpeed?: number
  delayBetweenPhrases?: number
}

export function TypingText({
  phrases,
  className = "",
  typingSpeed = 50,
  deletingSpeed = 30,
  delayBetweenPhrases = 3000,
}: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex % phrases.length]
    let timer: NodeJS.Timeout

    if (!isDeleting) {
      // Escribiendo
      if (displayedText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1))
        }, typingSpeed)
      } else {
        // Pausa antes de empezar a borrar
        timer = setTimeout(() => {
          setIsDeleting(true)
        }, delayBetweenPhrases)
      }
    } else {
      // Borrando
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentPhrase.slice(0, displayedText.length - 1))
        }, deletingSpeed)
      } else {
        // Pasar a siguiente frase
        setIsDeleting(false)
        setPhraseIndex((prev) => prev + 1)
        setLoopNum((prev) => prev + 1)
      }
    }

    return () => clearTimeout(timer)
  }, [displayedText, phraseIndex, isDeleting, phrases, typingSpeed, deletingSpeed, delayBetweenPhrases])

  return (
    <span className={className}>
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
