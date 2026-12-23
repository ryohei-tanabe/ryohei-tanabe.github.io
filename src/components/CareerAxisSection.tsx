import { profile } from '../data/profile';

export function CareerAxisSection() {
  return (
    <section
      id="axis"
      className="scroll-mt-28 border-t border-slate-200 bg-white py-12 sm:scroll-mt-20 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-baseline gap-3 border-b border-slate-200 pb-3">
          <span aria-hidden="true" className="font-mono text-base font-bold tracking-wider text-brand-700 sm:text-lg">
            04
          </span>
          <h2 className="section-title heading-balance font-bold text-slate-900">
            強み・志向
          </h2>
        </div>

        <div className="mt-6 space-y-4">
          {profile.careerAxes.map((axis) => (
            <div
              key={axis.number}
              className="print-avoid-break flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6"
            >
              <span
                lang="en"
                className="shrink-0 font-mono text-base font-bold tracking-wider text-brand-700 sm:pt-0.5"
              >
                {axis.number}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold text-slate-900">
                  {axis.title}
                </h3>
                <p className="mt-2 max-w-3xl text-base text-slate-800">
                  {axis.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
