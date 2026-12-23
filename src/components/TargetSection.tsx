import { Briefcase, Factory } from 'lucide-react';
import { profile } from '../data/profile';

export function TargetSection() {
  const { targetInfo } = profile;

  return (
    <section
      id="target"
      className="scroll-mt-28 border-t border-slate-200 py-12 sm:scroll-mt-20 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-baseline gap-3 border-b border-slate-200 pb-3">
          <span
            aria-hidden="true"
            className="font-mono text-base font-bold tracking-wider text-brand-700 sm:text-lg"
          >
            05
          </span>
          <h2 className="section-title heading-balance font-bold text-slate-900">
            志望領域・職種
          </h2>
        </div>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-800">
          {targetInfo.summary}
        </p>

        <div className="mt-6 space-y-4">
          <div className="print-avoid-break rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-900">志望職種</h3>
            </div>
            <ul className="mt-4 grid gap-4 md:grid-cols-2 print:grid-cols-2">
              {targetInfo.roles.map((item) => (
                <li
                  key={item.title}
                  className="rounded-md border border-slate-200/80 bg-slate-50/70 p-4"
                >
                  <p className="text-base font-bold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-base text-slate-700">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="print-avoid-break rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Factory className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-900">志望業界</h3>
            </div>
            <ul className="mt-4 grid gap-4 md:grid-cols-2 print:grid-cols-2">
              {targetInfo.industries.map((item) => (
                <li
                  key={item.title}
                  className="rounded-md border border-slate-200/80 bg-slate-50/70 p-4"
                >
                  <p className="text-base font-bold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-base text-slate-700">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
