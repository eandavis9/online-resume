import "reflect-metadata"; // required by inversify when using decorators
import { Container } from "inversify";

import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";

// repository implementations
import { StaticExperienceRepository } from "@/infrastructure/static/repositories/StaticExperienceRepository";
import { StaticProfileRepository } from "@/infrastructure/static/repositories/StaticProfileRepository";
import { StaticProjectRepository } from "@/infrastructure/static/repositories/StaticProjectRepository";
import { StaticSkillsRepository } from "@/infrastructure/static/repositories/StaticSkillsRepository";

// service classes
import { ExperienceService } from "@/services/ExperienceService";
import { ProfileService } from "@/services/ProfileService";
import { ProjectService } from "@/services/ProjectService";
import { SkillsService } from "@/services/SkillsService";

// repository interfaces (for typing only)
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";
import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { IProjectRepository } from "@/domain/repositories/IProjectRepository";
import type { ISkillsRepository } from "@/domain/repositories/ISkillsRepository";

// service interfaces (for typing only)
import type { IExperienceService } from "@/domain/services/IExperienceService";
import type { IProfileService } from "@/domain/services/IProfileService";
import type { IProjectService } from "@/domain/services/IProjectService";
import type { ISkillsService } from "@/domain/services/ISkillsService";

const container = new Container();

// bind repository implementations
container
  .bind<IExperienceRepository>(CONTAINER_IDENTIFIER.IExperienceRepository)
  .to(StaticExperienceRepository)
  .inSingletonScope();

container
  .bind<IProfileRepository>(CONTAINER_IDENTIFIER.IProfileRepository)
  .to(StaticProfileRepository)
  .inSingletonScope();

container
  .bind<IProjectRepository>(CONTAINER_IDENTIFIER.IProjectRepository)
  .to(StaticProjectRepository)
  .inSingletonScope();

container
  .bind<ISkillsRepository>(CONTAINER_IDENTIFIER.ISkillsRepository)
  .to(StaticSkillsRepository)
  .inSingletonScope();

// bind services to their interfaces
container
  .bind<IExperienceService>(CONTAINER_IDENTIFIER.IEXPERIENCESERVICE)
  .to(ExperienceService)
  .inSingletonScope();

container
  .bind<IProfileService>(CONTAINER_IDENTIFIER.IPROFILESERVICE)
  .to(ProfileService)
  .inSingletonScope();

container
  .bind<IProjectService>(CONTAINER_IDENTIFIER.IPROJECTSERVICE)
  .to(ProjectService)
  .inSingletonScope();

container
  .bind<ISkillsService>(CONTAINER_IDENTIFIER.ISKILLSSERVICE)
  .to(SkillsService)
  .inSingletonScope();

export { container };
