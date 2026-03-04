import type { Experience } from "@/domain/entities/Experience";

export interface IExperienceService {
  getAllExperiences(): Promise<Experience[]>;
  getExperienceById(id: string): Promise<Experience | null>;
}
