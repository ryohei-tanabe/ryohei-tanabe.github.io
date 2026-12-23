import { Github } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { href: '#portfolio', label: '制作物' },
  { href: '#experience', label: '経歴' },
  { href: '#skills', label: 'スキル' },
  { href: '#axis', label: '強み' },
  { href: '#target', label: '志望' },
  { href: '#location', label: '勤務地' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <a href="#main-content" className="skip-link">
        メインコンテンツへスキップ
      </a>
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="inline-flex min-h-10 items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 hover:text-brand-700"
        >
          <img
            src={profile.avatar}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
          />
          <span>{profile.nameJa}</span>
        </a>

        <nav aria-label="ページ内ナビゲーション" className="flex items-center gap-1 sm:gap-2">
          <ul className="flex flex-wrap items-center gap-0.5 sm:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:px-2.5 sm:text-base"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub プロフィール（新しいタブで開く）"
            className="ml-1 hidden min-h-9 min-w-9 items-center justify-center rounded border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
