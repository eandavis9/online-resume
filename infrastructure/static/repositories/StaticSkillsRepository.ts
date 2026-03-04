import { injectable } from "inversify";
import type { ISkillsRepository } from "@/domain/repositories/ISkillsRepository";
import { SKILLS } from "@/app/constants/resume";

@injectable()
export class StaticSkillsRepository implements ISkillsRepository {
  async get(): Promise<typeof SKILLS> {
    return SKILLS;
  }
}
