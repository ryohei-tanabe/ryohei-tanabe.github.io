import { ArrowUpRight, Calendar, Github, Mail, Printer } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold tracking-wider text-brand-700 sm:text-base">
            {profile.role}
          </p>
          <p className="text-sm font-medium text-slate-600">
            最終更新：{profile.lastUpdated}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <img
            src={profile.avatar}
            alt={`${profile.nameJa}のプロフィール画像`}
            width={144}
            height={144}
            fetchPriority="high"
            className="h-28 w-28 shrink-0 rounded-full object-cover shadow-xs ring-2 ring-slate-200 sm:h-36 sm:w-36"
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1
                id="main-content"
                tabIndex={-1}
                className="hero-title heading-balance font-bold tracking-tight text-slate-900 outline-none"
              >
                {profile.nameJa}
              </h1>
              <span lang="en" className="text-lg font-medium text-slate-600 sm:text-xl">
                {profile.nameEn}
              </span>
              <span className="text-sm font-medium text-slate-600 sm:text-base">
                （{profile.basicInfo}）
              </span>
            </div>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-800 sm:text-lg">
              {profile.tagline}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 print:hidden">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-900 px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-brand-800"
          >
            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>

          <a
            href={profile.links.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            <Mail className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
            <span>お問い合わせ</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            <Printer className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
            <span>印刷 / PDF保存</span>
          </button>
        </div>

        <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-700 sm:text-base">
          <Calendar className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
          <span>入社可能時期：{profile.availability}</span>
        </p>
      </div>
    </section>
  );
}
