import { ArrowUpRight, Cpu, Image as ImageIcon, Layers, Server } from 'lucide-react';
import { profile } from '../data/profile';

export function PortfolioSection() {
  const { featuredProject } = profile;

  return (
    <section id="portfolio" className="scroll-mt-28 py-12 sm:scroll-mt-20 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-baseline gap-3 border-b border-slate-200 pb-3">
          <span aria-hidden="true" className="font-mono text-base font-bold tracking-wider text-brand-700 sm:text-lg">
            01
          </span>
          <h2 className="section-title heading-balance font-bold text-slate-900">
            制作物
          </h2>
        </div>

        <article className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 lang="en" className="font-mono text-xl font-bold text-slate-900 sm:text-2xl">
                {featuredProject.name}
              </h3>
              <p className="mt-2.5 max-w-3xl text-base text-slate-800">
                {featuredProject.summary}
              </p>
            </div>

            <a
              href={featuredProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border border-brand-700/25 bg-brand-50 px-4 py-2 text-base font-semibold text-brand-800 transition-colors hover:border-brand-700/40 hover:bg-brand-100 print:hidden"
            >
              <span>GitHubで見る</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">（GitHubリポジトリを新しいタブで開く）</span>
            </a>
          </div>

          <ul
            aria-label="使用技術"
            className="mt-4 flex flex-wrap gap-2"
          >
            {featuredProject.techStack.map((tech) => (
              <li
                key={tech}
                lang="en"
                className="rounded border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-sm font-medium text-slate-800"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-4 md:grid-cols-2 print:grid-cols-2">
            {featuredProject.appealAxes.map((axis, idx) => {
              const Icon = idx === 0 ? Cpu : Server;
              return (
                <div
                  key={axis.target}
                  className="print-avoid-break rounded-md border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
                    <h4 className="text-base font-bold text-slate-900">{axis.target}</h4>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-base text-slate-800">
                    {axis.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 print:grid-cols-2">
            {featuredProject.mediaSlots.map((slot, idx) => {
              const SlotIcon = idx === 0 ? Layers : ImageIcon;
              return (
                <figure
                  key={slot.id}
                  className="flex flex-col overflow-hidden rounded-md border border-slate-200 bg-slate-50"
                >
                  {slot.src ? (
                    <a
                      href={slot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${slot.label}を新しいタブで拡大表示`}
                      className="block aspect-video w-full border-b border-slate-200 bg-white p-2 transition-opacity hover:opacity-90"
                    >
                      <img
                        src={slot.src}
                        alt={slot.alt}
                        width={800}
                        height={450}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </a>
                  ) : (
                    <div className="flex aspect-video w-full flex-col items-center justify-center border-b border-dashed border-slate-300 bg-slate-100/70 p-5 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600">
                        <SlotIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm font-semibold tracking-wider text-slate-700">
                        {slot.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-600">
                        {slot.title}
                      </p>
                    </div>
                  )}
                  <figcaption className="px-4 py-3 text-sm leading-relaxed text-slate-700">
                    <span>{slot.caption}</span>
                    {slot.src && (
                      <span className="ml-1 text-slate-500 print:hidden">（画像クリックで拡大）</span>
                    )}
                    {slot.videoUrl && (
                      <div className="mt-2 print:hidden">
                        <a
                          href={slot.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-8 items-center gap-1 font-medium text-brand-700 underline underline-offset-4 hover:text-brand-900"
                        >
                          <span>{slot.videoLabel ?? '動画を見る'}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="print-avoid-break hidden print:mt-4 print:flex print:items-center print:gap-3.5 print:rounded-md print:border print:border-slate-200 print:bg-slate-50 print:p-3">
            <img
              src="/images/qr-repo.svg"
              alt={`${featuredProject.name} の GitHub リポジトリ QRコード`}
              width={72}
              height={72}
              className="h-[72px] w-[72px] shrink-0 rounded border border-slate-200 bg-white p-1"
            />
            <div className="min-w-0 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                デモ動画・ソースコード（GitHub）
              </p>
              <p lang="en" className="mt-0.5 break-all font-mono text-xs text-slate-600">
                {featuredProject.repoUrl}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
