import { profile } from '../data/profile';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-28 border-t border-slate-200 bg-white py-12 sm:scroll-mt-20 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-baseline gap-3 border-b border-slate-200 pb-3">
          <span aria-hidden="true" className="font-mono text-base font-bold tracking-wider text-brand-700 sm:text-lg">
            02
          </span>
          <h2 className="section-title heading-balance font-bold text-slate-900">
            経歴要約
          </h2>
        </div>

        <ol className="mt-7 space-y-8 border-l-2 border-slate-200 pl-5 sm:pl-7">
          {profile.experiences.map((exp) => (
            <li key={exp.role} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[27px] top-2 h-3 w-3 rounded-full border-2 border-brand-700 bg-white sm:-left-[35px]"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {exp.role}
                </h3>
                <span className="rounded bg-slate-100 px-3 py-0.5 font-mono text-sm font-medium text-slate-700">
                  {exp.period}
                </span>
              </div>
              <p className="mt-1 text-base font-medium text-brand-700">
                {exp.organization}
              </p>
              <p className="mt-2.5 max-w-3xl text-base text-slate-800">
                {exp.summary}
              </p>
              <ul className="mt-3 space-y-2 text-base text-slate-700">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {exp.exitReasons && exp.exitReasons.length > 0 && (
                <div className="mt-3.5 rounded-md border border-slate-200/80 bg-slate-50 px-4 py-3">
                  <p className="text-sm font-semibold text-slate-700">退職理由</p>
                  <ul className="mt-1.5 space-y-1 text-base text-slate-700">
                    {exp.exitReasons.map((reason) => (
                      <li key={reason} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-slate-400">
                          –
                        </span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
