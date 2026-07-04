import { data } from '../data'

export default function Projects({ onSelect }) {
  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-20">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600">Projects</span>
        <h2 className="text-[clamp(1.5rem,3.5vw,2.2rem)] font-black tracking-tight text-zinc-900 dark:text-white">
          Things I've built
        </h2>
      </div>

      <div className="space-y-5">
        {data.projects.map(p => (
          <div
            key={p.id}
            onClick={() => onSelect(p)}
            className="group grid grid-cols-1 md:grid-cols-2 border border-zinc-100 dark:border-zinc-800
              rounded-2xl overflow-hidden cursor-pointer
              bg-white dark:bg-zinc-900
              hover:border-zinc-300 dark:hover:border-zinc-600
              hover:shadow-lg dark:hover:shadow-zinc-950/50
              transition-all duration-200">

            {/* Left: info */}
            <div className="p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="text-[11px] font-bold text-zinc-300 dark:text-zinc-700 tabular-nums">{p.index}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.09em]
                    px-2 py-0.5 rounded-full
                    bg-zinc-100 dark:bg-zinc-800
                    border border-zinc-200 dark:border-zinc-700
                    text-zinc-500 dark:text-zinc-400">
                    {p.category}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-600 ml-auto">{p.year}</span>
                </div>
                <h3 className="text-[clamp(0.9rem,1.8vw,1.1rem)] font-bold text-zinc-900 dark:text-white
                  tracking-tight leading-snug mb-2">
                  {p.name}
                </h3>
                <p className="text-[13px] text-zinc-400 dark:text-zinc-500 leading-relaxed">{p.tagline}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.stack.slice(0, 4).map(s => (
                    <span key={s}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full
                        border border-zinc-200 dark:border-zinc-700
                        text-zinc-500 dark:text-zinc-400
                        bg-zinc-50 dark:bg-zinc-800">
                      {s}
                    </span>
                  ))}
                </div>
                <span className="text-[13px] font-semibold text-zinc-900 dark:text-white
                  flex items-center gap-1.5">
                  View project
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>

            {/* Right: screenshot */}
            <div className="overflow-hidden border-t md:border-t-0 md:border-l
              border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
              <img
                src={p.coverImage}
                alt={p.name}
                className="w-full h-full object-cover min-h-[180px]
                  transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
