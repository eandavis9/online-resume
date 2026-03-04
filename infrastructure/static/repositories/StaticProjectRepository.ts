import { injectable } from "inversify";
import type { IProjectRepository } from "@/domain/repositories/IProjectRepository";
import type { Project } from "@/domain/entities/Project";
import { PROJECTS } from "@/app/constants/resume";

@injectable()
export class StaticProjectRepository implements IProjectRepository {
  async getAll(): Promise<Project[]> {
    return PROJECTS.map((p, index) => ({
      id: String(index),
      ...p,
    }));
  }

  async getById(id: string): Promise<Project | null> {
    const project = PROJECTS[Number(id)];
    if (!project) return null;
    return { id, ...project };
  }
}
