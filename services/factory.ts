import { container } from "@/infrastructure/ioc/container";
import { TYPES } from "@/infrastructure/ioc/types";
import { ExperienceService } from "@/services/ExperienceService";
import { ProfileService } from "@/services/ProfileService";
import { ProjectService } from "@/services/ProjectService";
import { SkillsService } from "@/services/SkillsService";

// this helper remains for legacy callers; under the hood it simply
// resolves instances from the DI container. the container is configured
// once during application startup (see infrastructure/ioc/container.ts)
export function createServices() {
  return {
    experienceService: container.get<ExperienceService>(
      TYPES.ExperienceService
    ),
    profileService: container.get<ProfileService>(TYPES.ProfileService),
    projectService: container.get<ProjectService>(TYPES.ProjectService),
    skillsService: container.get<SkillsService>(TYPES.SkillsService),
  };
}
