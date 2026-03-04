import type { Skills } from "@/domain/entities/Skills";

interface SkillsSectionProps {
  skills: Skills;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-8">
        <div className="mb-14">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-2">
            Expertise
          </p>
          <h2 className="text-4xl font-bold text-slate-900">Skills</h2>
          <div className="mt-3 w-16 h-1 bg-amber-400 rounded" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-5">
              Technical
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.technical.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 bg-slate-900 text-white text-sm rounded-full"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-5">
              Non-Technical
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.nonTechnical.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 border border-slate-300 text-slate-700 text-sm rounded-full hover:border-amber-400 hover:text-amber-600 transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
