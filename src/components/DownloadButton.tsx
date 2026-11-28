import type { ReactNode } from 'react'
import AndroidIcon from './AndroidIcon'

type Props = {
  href: string
  /** Small line under the big label, for example the version */
  sub?: ReactNode
  /** true = starts the APK download, false = opens a page */
  file?: boolean
  size?: 'md' | 'lg'
  className?: string
}

/** Eye-catching "Download for Android" button: dark store-style pill, Android logo, soft pulse ring */
export default function DownloadButton({ href, sub = 'Free Android app', file = false, size = 'md', className = '' }: Props) {
  const big = size === 'lg'
  return (
    <span className={`relative inline-block ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 animate-ping2 rounded-2xl bg-[#3DDC84]/40" />
      <a
        href={href}
        {...(file ? { download: true } : {})}
        className={`group relative inline-flex items-center gap-3 rounded-2xl border border-[#3DDC84]/60 bg-[#0B2A30] text-white shadow-lg shadow-[#3DDC84]/25 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#3DDC84]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84] ${big ? 'px-7 py-3.5' : 'px-4 py-2'}`}
      >
        <AndroidIcon size={big ? 40 : 28} className="transition group-hover:scale-110" />
        <span className="flex flex-col items-start text-left leading-tight">
          <span className={`${big ? 'text-xs' : 'text-[10px]'} font-medium uppercase tracking-wider text-[#3DDC84]`}>{sub}</span>
          <span className={`${big ? 'text-xl' : 'text-[15px]'} font-bold`}>Download for Android</span>
        </span>
        <span aria-hidden="true" className={`${big ? 'text-2xl' : 'text-lg'} transition group-hover:translate-y-0.5`}>⬇</span>
      </a>
    </span>
  )
}
