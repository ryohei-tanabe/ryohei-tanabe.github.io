import { Award } from 'lucide-react';
import { profile } from '../data/profile';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-28 border-t border-slate-200 py-12 sm:scroll-mt-20 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-baseline gap-3 border-b border-slate-200 pb-3">
          <span aria-hidden="true" className="font-mono text-base font-bold tracking-wider text-brand-700 sm:text-lg">
            03
          </span>
          <h2 className="section-title heading-balance font-bold text-slate-900">
            技術スタック・資格
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 print:grid-cols-2">
          {profile.skills.map((group) => (
            <div
              key={group.category}
              className="print-avoid-break rounded-lg border border-slate-200 bg-white p-5"
            >
              <h3 className="text-base font-bold text-slate-900">
                {group.category}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{group.subtitle}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-800"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="print-avoid-break mt-4 rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900">
              資格・語学
            </h3>
          </div>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {profile.qualifications.map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-slate-200/80 bg-slate-50/70 px-4 py-3"
              >
                <dt className="text-sm font-semibold text-brand-700">{item.label}</dt>
                <dd className="mt-2">
                  <ul className="space-y-1.5 text-base text-slate-800">
                    {item.items.map((entry) => (
                      <li key={entry} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
