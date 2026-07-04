import { data } from '../data'

export default function Hero() {
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 pt-32 pb-20">
      {/* Avatar + status */}
      <div className="flex items-center gap-5 mb-10 flex-wrap">
        <div className="w-20 h-20 rounded-full border-2 border-zinc-200 dark:border-zinc-800 overflow-hidden flex-shrink-0 bg-zinc-100 dark:bg-zinc-900">
          <img src={data.avatar} alt="Amal Krishnan" className="w-full h-full object-cover object-[center_13%]" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-white animate-pulse" />
            <span className="text-[13px] font-medium text-zinc-400 dark:text-zinc-500">Open to opportunities</span>
          </div>
          <p className="text-[13px] text-zinc-400 dark:text-zinc-500">{data.location} · {data.phone}</p>
        </div>
      </div>

      {/* Name */}
      <h1 className="animate-fade-up text-[clamp(3rem,9vw,5.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-zinc-900 dark:text-white mb-7">
        {data.name.split(' ').slice(0,2).map((w,i) => (
          <span key={i} className="block">{w}</span>
        ))}
        <span className="block text-zinc-400 dark:text-zinc-600">
          {data.name.split(' ').slice(2).join(' ')}
        </span>
      </h1>

      <div className="w-10 h-0.5 bg-zinc-900 dark:bg-white opacity-15 mb-7" />

      <p className="text-[clamp(1rem,2.2vw,1.15rem)] text-zinc-500 dark:text-zinc-400 max-w-lg leading-relaxed mb-8">
        {data.tagline}
      </p>

      {/* About paragraphs */}
      <div className="max-w-2xl mb-9 space-y-4">
        {data.about.map((p, i) => (
          <p key={i} className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-[1.85]">{p}</p>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex gap-3 flex-wrap">
        <a href={`mailto:${data.email}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-semibold
            bg-zinc-900 text-white dark:bg-white dark:text-zinc-900
            hover:opacity-85 transition-opacity">
          Get in touch →
        </a>
        <a href={`https://${data.github}`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-medium
            border border-zinc-200 dark:border-zinc-800
            text-zinc-700 dark:text-zinc-300
            hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
          GitHub ↗
        </a>
        <a href={`https://${data.linkedin}`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-medium
            border border-zinc-200 dark:border-zinc-800
            text-zinc-700 dark:text-zinc-300
            hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
          LinkedIn ↗
        </a>
      </div>
    </section>
  )
}
