import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8">
      <div className="mx-auto max-w-4xl px-4 text-sm text-slate-600 sm:px-6">
        <p className="mb-3 text-slate-700">
          採用・カジュアル面談・その他のお問い合わせは「お問い合わせ」リンクよりご連絡ください。
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p lang="en">
            &copy; {new Date().getFullYear()} {profile.nameEn}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-slate-600">
              最終更新：{profile.lastUpdated}
            </span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline"
            >
              GitHub
            </a>
            <a
              href={profile.links.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline"
            >
              お問い合わせ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
