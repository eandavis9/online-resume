import { container } from "@/infrastructure/ioc/container";
import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";
import type { IExperienceService } from "@/domain/services/IExperienceService";
import type { IProfileService } from "@/domain/services/IProfileService";
import type { IProjectService } from "@/domain/services/IProjectService";
import type { ISkillsService } from "@/domain/services/ISkillsService";
import { ProfileSection } from "@/app/components/sections/ProfileSection";
import { ExperienceSection } from "@/app/components/sections/ExperienceSection";
import { ProjectsSection } from "@/app/components/sections/ProjectsSection";
import { SkillsSection } from "@/app/components/sections/SkillsSection";


export default async function ResumePage() {
  const experienceService = container.get<IExperienceService>(CONTAINER_IDENTIFIER.IEXPERIENCESERVICE);
  const profileService = container.get<IProfileService>(CONTAINER_IDENTIFIER.IPROFILESERVICE);
  const projectService = container.get<IProjectService>(CONTAINER_IDENTIFIER.IPROJECTSERVICE);
  const skillsService = container.get<ISkillsService>(CONTAINER_IDENTIFIER.ISKILLSSERVICE);

  const [profile, experiences, projects, skills] = await Promise.all([
    profileService.getProfile(),
    experienceService.getAllExperiences(),
    projectService.getAllProjects(),
    skillsService.getSkills(),
  ]);

  return (
    <>
      {profile && <ProfileSection profile={profile} />}
      <ExperienceSection experiences={experiences} />
      <ProjectsSection projects={projects} />
      <SkillsSection skills={skills} />
    </>
  );
}
