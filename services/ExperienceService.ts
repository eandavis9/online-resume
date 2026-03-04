import { injectable, inject } from "inversify";
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";
import type { IExperienceService } from "@/domain/services/IExperienceService";
import type { Experience } from "@/domain/entities/Experience";
import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";

@injectable()
export class ExperienceService implements IExperienceService {
  constructor(
    @inject(CONTAINER_IDENTIFIER.IExperienceRepository)
    private readonly repo: IExperienceRepository
  ) {}

  async getAllExperiences(): Promise<Experience[]> {
    return this.repo.getAll();
  }

  async getExperienceById(id: string): Promise<Experience | null> {
    return this.repo.getById(id);
  }
}
