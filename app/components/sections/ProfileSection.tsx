import type { Profile } from "@/domain/entities/Profile";

interface ProfileSectionProps {
  profile: Profile;
}

export function ProfileSection({ profile }: ProfileSectionProps) {
  return (
    <section id="home" className="min-h-screen bg-slate-900 flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-8 py-24 w-full">
        <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-4">
          Hello, I&apos;m
        </p>
        <h1 className="text-6xl font-bold text-white mb-3 leading-tight">
          {profile.name}
        </h1>
        <p className="text-2xl text-slate-400 mb-8">{profile.title}</p>
        <p className="text-slate-400 max-w-2xl leading-relaxed text-lg mb-12">
          {profile.summary}
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="px-6 py-3 bg-amber-400 text-slate-900 font-semibold rounded hover:bg-amber-300 transition-colors"
          >
            Contact Me
          </a>
          {profile.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded hover:border-amber-400 hover:text-amber-400 transition-colors"
            >
              LinkedIn
            </a>
          )}
          {profile.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded hover:border-amber-400 hover:text-amber-400 transition-colors"
            >
              GitHub
            </a>
          )}
        </div>

        <div className="mt-20 flex gap-6 text-slate-500 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-amber-400 transition-colors"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  );
}
