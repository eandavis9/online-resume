import { injectable, inject } from "inversify";
import type { IProjectRepository } from "@/domain/repositories/IProjectRepository";
import type { IProjectService } from "@/domain/services/IProjectService";
import type { Project } from "@/domain/entities/Project";
import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";

@injectable()
export class ProjectService implements IProjectService {
  constructor(
    @inject(CONTAINER_IDENTIFIER.IProjectRepository)
    private readonly repo: IProjectRepository
  ) {}

  async getAllProjects(): Promise<Project[]> {
    return this.repo.getAll();
  }
}
