import { data } from '../data'

export default function Footer() {
  return (
    <footer className="max-w-4xl mx-auto px-6 py-8 border-t border-zinc-100 dark:border-zinc-900
      flex flex-wrap items-center justify-between gap-4">
      <span className="text-[13px] text-zinc-400 dark:text-zinc-600">© 2025 Amal Krishnan V P</span>
      <div className="flex gap-5">
        {[
          ['Email',    `mailto:${data.email}`],
          ['GitHub',   `https://${data.github}`],
          ['LinkedIn', `https://${data.linkedin}`],
        ].map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer"
            className="text-[13px] font-medium text-zinc-400 dark:text-zinc-600
              hover:text-zinc-900 dark:hover:text-white transition-colors">
            {label}
          </a>
        ))}
      </div>
    </footer>
  )
}
