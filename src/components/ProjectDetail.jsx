import { useState, useEffect } from 'react'

export default function ProjectDetail({ project: p, onBack }) {
  const [activeShot, setActiveShot] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setActiveShot(0)
  }, [p])

  return (
    <div className="max-w-3xl mx-auto px-6 pt-10 pb-24 animate-fade-up">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-[14px] font-medium
          text-zinc-400 dark:text-zinc-500
          hover:text-zinc-900 dark:hover:text-white
          transition-colors mb-10">
        ← Back to projects
      </button>

      {/* Meta */}
      <div className="flex items-center gap-2.5 mb-4 flex-wrap">
        <span className="text-[12px] font-bold text-zinc-300 dark:text-zinc-700">{p.index}</span>
        <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-400 dark:text-zinc-500">{p.category}</span>
        <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="text-[12px] text-zinc-400 dark:text-zinc-500">{p.year}</span>
      </div>

      {/* Title */}
      <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-black tracking-[-0.03em] leading-[1.05]
        text-zinc-900 dark:text-white mb-4">
        {p.name}
      </h1>
      <p className="text-[16px] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl mb-7">
        {p.summary}
      </p>

      {/* Buttons */}
      <div className="flex gap-3 flex-wrap mb-9">
        <a href={`https://${p.live}`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-semibold
            bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 hover:opacity-85 transition-opacity">
          ↗ Live demo
        </a>
        <a href={`https://${p.github}`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-medium
            border border-zinc-200 dark:border-zinc-800
            text-zinc-700 dark:text-zinc-300
            hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
          ⌥ GitHub
        </a>
      </div>

      {/* Main screenshot */}
      <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800
        bg-zinc-100 dark:bg-zinc-900 mb-3">
        <img
          src={p.screenshots[activeShot]}
          alt={`${p.name} screenshot ${activeShot + 1}`}
          className="w-full block object-cover aspect-video"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2.5 mb-10">
        {p.screenshots.map((src, i) => (
          <button
            key={i}
            onClick={() => setActiveShot(i)}
            className={`flex-1 rounded-xl overflow-hidden transition-all duration-200
              ${activeShot === i
                ? 'ring-2 ring-zinc-900 dark:ring-white opacity-100'
                : 'opacity-40 hover:opacity-65'}
              bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800`}>
            <img src={src} alt={`thumb ${i + 1}`} className="w-full block aspect-video object-cover" />
          </button>
        ))}
      </div>

      {/* Stack */}
      <div className="flex flex-wrap gap-2 pb-8 border-b border-zinc-100 dark:border-zinc-800 mb-8">
        {p.stack.map(s => (
          <span key={s}
            className="px-3 py-1 rounded-full text-[12px] font-medium
              border border-zinc-200 dark:border-zinc-700
              bg-zinc-50 dark:bg-zinc-800
              text-zinc-600 dark:text-zinc-400">
            {s}
          </span>
        ))}
      </div>

      {/* Content sections */}
      <div className="space-y-10">
        {[{ label: 'The Problem', body: p.problem }, { label: 'The Solution', body: p.solution }].map(({ label, body }) => (
          <div key={label}>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600 mb-3">
              {label}
            </p>
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-[1.85]">{body}</p>
          </div>
        ))}

        {/* Features */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600 mb-4">
            Key Features
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {p.features.map(f => (
              <div key={f}
                className="flex items-start gap-3 px-4 py-3
                  bg-zinc-50 dark:bg-zinc-900
                  border border-zinc-100 dark:border-zinc-800 rounded-xl">
                <span className="text-zinc-900 dark:text-white text-[13px] mt-0.5 flex-shrink-0">✓</span>
                <span className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-snug">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600 mb-3">
            Engineering Challenges
          </p>
          <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-[1.85]">{p.challenges}</p>
        </div>

        {/* Result */}
        <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900
          border border-zinc-100 dark:border-zinc-800">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600 mb-2">
            Result
          </p>
          <p className="text-[15px] text-zinc-600 dark:text-zinc-300 leading-[1.75]">{p.result}</p>
        </div>
      </div>
    </div>
  )
}
