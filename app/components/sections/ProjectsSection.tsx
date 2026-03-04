import type { Project } from "@/domain/entities/Project";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-5xl mx-auto px-8">
        <div className="mb-14">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Work
          </p>
          <h2 className="text-4xl font-bold text-white">Projects</h2>
          <div className="mt-3 w-16 h-1 bg-amber-400 rounded" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-amber-400/50 hover:shadow-xl hover:shadow-amber-400/5 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-amber-400 transition-colors text-sm ml-4 shrink-0"
                  >
                    ↗ View
                  </a>
                )}
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 text-xs bg-slate-700 text-amber-300 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
