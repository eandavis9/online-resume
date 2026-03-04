import { injectable, inject } from "inversify";
import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { IProfileService } from "@/domain/services/IProfileService";
import type { Profile } from "@/domain/entities/Profile";
import { CONTAINER_IDENTIFIER } from "@/infrastructure/ioc/types";

@injectable()
export class ProfileService implements IProfileService {
  constructor(
    @inject(CONTAINER_IDENTIFIER.IProfileRepository)
    private readonly repo: IProfileRepository
  ) {}

  async getProfile(): Promise<Profile | null> {
    return this.repo.get();
  }
}
