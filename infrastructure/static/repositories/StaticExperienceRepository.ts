import { injectable } from "inversify";
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";
import type { Experience } from "@/domain/entities/Experience";
import { EXPERIENCES } from "@/app/constants/resume";

@injectable()
export class StaticExperienceRepository implements IExperienceRepository {
  async getAll(): Promise<Experience[]> {
    return EXPERIENCES;
  }

  async getById(id: string): Promise<Experience | null> {
    return EXPERIENCES.find((e) => e.id === id) ?? null;
  }
}
