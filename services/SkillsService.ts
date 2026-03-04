import { injectable, inject } from "inversify";
import type { ISkillsRepository } from "@/domain/repositories/ISkillsRepository";
import type { ISkillsService } from "@/domain/services/ISkillsService";
import type { Skills } from "@/domain/entities/Skills";
import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";

@injectable()
export class SkillsService implements ISkillsService {
  constructor(
    @inject(CONTAINER_IDENTIFIER.ISkillsRepository)
    private readonly repo: ISkillsRepository
  ) {}

  async getSkills(): Promise<Skills> {
    return this.repo.get();
  }
}
