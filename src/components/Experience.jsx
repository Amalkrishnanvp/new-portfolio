import { data } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="max-w-4xl mx-auto px-6 py-20">
      {/* Experience */}
      <div className="flex items-baseline gap-4 mb-10">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600">Experience</span>
        <h2 className="text-[clamp(1.5rem,3.5vw,2.2rem)] font-black tracking-tight text-zinc-900 dark:text-white">
          Where I've worked
        </h2>
      </div>

      <div className="space-y-4 mb-14">
        {data.experience.map((e, i) => (
          <div key={i}
            className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl
              hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[15px] text-zinc-900 dark:text-white">{e.role}</span>
                <span className="text-zinc-300 dark:text-zinc-700">·</span>
                <span className="text-[14px] font-medium text-zinc-500 dark:text-zinc-400">{e.company}</span>
              </div>
              <span className="text-[12px] text-zinc-400 dark:text-zinc-600 tabular-nums">{e.period}</span>
            </div>
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 leading-[1.75]">{e.desc}</p>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="flex items-baseline gap-4 mb-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600">Education</span>
        <h2 className="text-[clamp(1.2rem,2.5vw,1.6rem)] font-bold tracking-tight text-zinc-900 dark:text-white">
          Academic background
        </h2>
      </div>

      <div className="space-y-3 mb-14">
        {data.education.map((e, i) => (
          <div key={i}
            className="px-5 py-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl
              hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-[14px] text-zinc-900 dark:text-white mb-0.5">{e.degree}</p>
                <p className="text-[13px] text-zinc-500 dark:text-zinc-400">{e.school}</p>
              </div>
              <span className="text-[12px] text-zinc-400 dark:text-zinc-600 tabular-nums">{e.period}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-600 mb-4">
        Certifications
      </p>
      <div className="flex flex-wrap gap-3">
        {data.certifications.map((c, i) => (
          <div key={i}
            className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-zinc-900
              border border-zinc-100 dark:border-zinc-800 rounded-xl">
            <span className="text-xl">🏅</span>
            <div>
              <p className="text-[13px] font-semibold text-zinc-900 dark:text-white">{c.name}</p>
              <p className="text-[12px] text-zinc-400 dark:text-zinc-600">{c.issuer} · {c.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
