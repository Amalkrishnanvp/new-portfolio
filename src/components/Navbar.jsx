import { useState, useEffect } from 'react'

const NAV = ['about', 'skills', 'experience', 'projects']

export default function Navbar({ dark, setDark }) {
  const [active, setActive] = useState('about')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setActive(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled
        ? 'border-b border-zinc-200 dark:border-zinc-800 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md'
        : 'bg-transparent'}`}>
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => scrollTo('about')}
          className="text-[15px] font-black tracking-tight text-zinc-900 dark:text-white">
          AK<span className="text-zinc-300 dark:text-zinc-700">.</span>
        </button>

        <div className="flex items-center gap-1">
          {NAV.map(n => (
            <button
              key={n}
              onClick={() => scrollTo(n)}
              className={`text-[13px] font-medium px-3 py-1.5 rounded-lg capitalize transition-all duration-150
                ${active === n
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                  : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}>
              {n}
            </button>
          ))}

          <button
            onClick={() => setDark(!dark)}
            className="ml-2 w-9 h-8 flex items-center justify-center rounded-lg border
              border-zinc-200 dark:border-zinc-800
              bg-zinc-100 dark:bg-zinc-800
              text-[15px] transition-all duration-200"
            title="Toggle theme">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
