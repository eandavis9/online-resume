import type { Experience } from "@/domain/entities/Experience";
import { DateRange } from "@/app/components/ui/DateRange";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-8">
        <div className="mb-14">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-2">
            Career
          </p>
          <h2 className="text-4xl font-bold text-slate-900">Work Experience</h2>
          <div className="mt-3 w-16 h-1 bg-amber-400 rounded" />
        </div>

        <div className="relative">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative pl-10 pb-12 border-l-2 border-slate-200 last:pb-0 group"
            >
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-amber-400 border-2 border-white group-hover:scale-125 transition-transform" />

              <div className="bg-slate-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-amber-600 font-medium">{exp.company}</p>
                  </div>
                  <DateRange startDate={exp.start_date} endDate={exp.end_date} />
                </div>

                <p className="text-slate-600 mb-4 leading-relaxed">{exp.role_summary}</p>

                <ul className="space-y-1.5">
                  {exp.responsibilities.map((task, i) => (
                    <li key={i} className="flex gap-2 text-slate-600 text-sm leading-relaxed">
                      <span className="text-amber-400 shrink-0 mt-0.5">▸</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
