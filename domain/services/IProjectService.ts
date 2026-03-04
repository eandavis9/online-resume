import type { Project } from "@/domain/entities/Project";

export interface IProjectService {
  getAllProjects(): Promise<Project[]>;
}
