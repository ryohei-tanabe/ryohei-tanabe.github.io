import { MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export function WorkLocationSection() {
  const { workLocation } = profile;

  return (
    <section
      id="location"
      className="scroll-mt-28 border-t border-slate-200 bg-white py-12 sm:scroll-mt-20 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-baseline gap-3 border-b border-slate-200 pb-3">
          <span
            aria-hidden="true"
            className="font-mono text-base font-bold tracking-wider text-brand-700 sm:text-lg"
          >
            06
          </span>
          <h2 className="section-title heading-balance font-bold text-slate-900">
            希望勤務地・働き方
          </h2>
        </div>

        <div className="print-avoid-break mt-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-5 py-4">
          <MapPin
            className="mt-0.5 h-5 w-5 shrink-0 text-brand-700"
            aria-hidden="true"
          />
          <p className="text-base font-medium text-slate-800">
            {workLocation.premise}
          </p>
        </div>

        <div className="print-avoid-break mt-4 rounded-lg border border-brand-700/25 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-brand-900 px-2.5 py-1 text-sm font-semibold text-white">
              {workLocation.primary.badge}
            </span>
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
              {workLocation.primary.title}
            </h3>
          </div>
          <p className="mt-2 text-base text-slate-700">
            {workLocation.primary.criteria}
          </p>
          <dl className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200/80">
            {workLocation.primary.areas.map((area) => (
              <div
                key={area.prefecture}
                className="py-2.5 sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4"
              >
                <dt className="text-base font-semibold text-slate-900">
                  {area.prefecture}
                </dt>
                <dd className="mt-0.5 text-base text-slate-800 sm:mt-0">
                  {area.cities}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 print:grid-cols-2">
          {workLocation.secondary.map((tier) => (
            <div
              key={tier.badge}
              className="print-avoid-break flex flex-col rounded-lg border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div>
                <span className="inline-block rounded border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-sm font-semibold text-slate-700">
                  {tier.badge}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {tier.title}
              </h3>
              <p className="mt-2.5 text-base text-slate-800">
                {tier.description}
              </p>
              {tier.areas && (
                <div className="mt-4 rounded-md border border-slate-200/80 bg-slate-50/70 px-4 py-3">
                  {tier.areaLabel && (
                    <p className="text-sm font-semibold text-brand-700">
                      {tier.areaLabel}
                    </p>
                  )}
                  <p className="mt-1 text-base text-slate-800">{tier.areas}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="print-avoid-break mt-4 rounded-md border border-slate-200 bg-slate-100/80 px-4 py-3 text-sm leading-relaxed text-slate-700">
          {workLocation.note}
        </p>
      </div>
    </section>
  );
}
