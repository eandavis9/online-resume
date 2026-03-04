import { container } from "@/infrastructure/ioc/container";
import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";
import type { IExperienceService } from "@/domain/services/IExperienceService";
import type { IProfileService } from "@/domain/services/IProfileService";
import type { IProjectService } from "@/domain/services/IProjectService";
import type { ISkillsService } from "@/domain/services/ISkillsService";

// this helper remains for legacy callers; under the hood it simply
// resolves instances from the DI container. the container is configured
// once during application startup (see infrastructure/ioc/container.ts)
export function createServices() {
  return {
    experienceService: container.get<IExperienceService>(CONTAINER_IDENTIFIER.IEXPERIENCESERVICE),
    profileService: container.get<IProfileService>(CONTAINER_IDENTIFIER.IPROFILESERVICE),
    projectService: container.get<IProjectService>(CONTAINER_IDENTIFIER.IPROJECTSERVICE),
    skillsService: container.get<ISkillsService>(CONTAINER_IDENTIFIER.ISKILLSSERVICE),
  };
}
