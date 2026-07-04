import { data } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-20">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600">Skills</span>
        <h2 className="text-[clamp(1.5rem,3.5vw,2.2rem)] font-black tracking-tight text-zinc-900 dark:text-white">
          What I work with
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.skills.map(s => (
          <div key={s.category}
            className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600 mb-4">
              {s.category}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {s.items.map(item => (
                <span key={item}
                  className="inline-block px-3 py-1 rounded-full text-[12px] font-medium
                    bg-zinc-50 dark:bg-zinc-800
                    border border-zinc-200 dark:border-zinc-700
                    text-zinc-600 dark:text-zinc-400
                    hover:border-zinc-400 dark:hover:border-zinc-500
                    hover:text-zinc-900 dark:hover:text-white
                    transition-all duration-150 cursor-default">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
