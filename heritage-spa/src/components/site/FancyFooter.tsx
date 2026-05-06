import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function FancyFooter({ t }: Props) {
  return (
    <footer className="relative z-10 bg-paper">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-16 md:px-10 md:pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-[radial-gradient(ellipse_at_10%_0%,rgba(46,139,139,0.14),transparent_55%),radial-gradient(ellipse_at_90%_65%,rgba(195,60,35,0.12),transparent_58%)] p-8 shadow-[0_34px_110px_-56px_rgba(26,26,26,0.28)] ring-1 ring-black/5 md:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(26,26,26,0.04),transparent,rgba(26,26,26,0.04))]" />
          <div className="relative grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">Dujiangyan · Anlan</p>
              <h2 className="mt-3 text-3xl font-semibold text-ink md:text-4xl">Light structure. Heavy water.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
                {t.footer}
              </p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-paper/70 p-5 text-sm text-ink-soft backdrop-blur-sm md:p-6">
              <p className="font-semibold text-ink">Notes</p>
              <ul className="mt-3 space-y-2">
                <li>Static assets, self-hosted fonts.</li>
                <li>No third-party trackers.</li>
                <li>Content and media are editable in the source.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

