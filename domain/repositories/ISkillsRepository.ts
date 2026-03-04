import type { Skills } from "@/domain/entities/Skills";

export interface ISkillsRepository {
  get(): Promise<Skills>;
}
