// centralized symbols used for dependency injection
// each entry is a unique Symbol so the container can distinguish
export const CONTAINER_IDENTIFIER = {
  IExperienceRepository: Symbol.for("IExperienceRepository"),
  IProfileRepository: Symbol.for("IProfileRepository"),
  IProjectRepository: Symbol.for("IProjectRepository"),
  ISkillsRepository: Symbol.for("ISkillsRepository"),

  IEXPERIENCESERVICE: Symbol.for("IExperienceService"),
  IPROFILESERVICE: Symbol.for("IProfileService"),
  IPROJECTSERVICE: Symbol.for("IProjectService"),
  ISKILLSSERVICE: Symbol.for("ISkillsService"),
};
