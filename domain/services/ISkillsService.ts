import type { Skills } from "@/domain/entities/Skills";

export interface ISkillsService {
  getSkills(): Promise<Skills>;
}
