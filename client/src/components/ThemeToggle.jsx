import { useState } from 'react'
import { motion } from "motion/react"
import { BsMoonStars, BsSun } from "react-icons/bs"

function ThemeToggle() {
  // index.html adds the "dark" class before React loads, so read it from there
  const [isDark, setIsDark] = useState(
    () => document.documentElement.classList.contains("dark")
  )

  const toggleTheme = () => {
    const next = !isDark
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem("theme", next ? "dark" : "light")
    } catch {
      // storage can be blocked (e.g. private mode); the theme still switches for this visit
    }
    setIsDark(next)
  }

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className='w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-yellow-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition'>
      <motion.span
        key={isDark ? "sun" : "moon"}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}>
        {isDark ? <BsSun size={17} /> : <BsMoonStars size={16} />}
      </motion.span>
    </motion.button>
  )
}

export default ThemeToggle
