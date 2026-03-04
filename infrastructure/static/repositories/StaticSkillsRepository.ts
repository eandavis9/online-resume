import { injectable } from "inversify";
import type { ISkillsRepository } from "@/domain/repositories/ISkillsRepository";
import type { Skills } from "@/domain/entities/Skills";
import { SKILLS } from "@/app/constants/resume";

@injectable()
export class StaticSkillsRepository implements ISkillsRepository {
  async get(): Promise<Skills> {
    return SKILLS;
  }
}
