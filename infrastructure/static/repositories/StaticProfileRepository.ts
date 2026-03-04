import { injectable } from "inversify";
import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { Profile } from "@/domain/entities/Profile";
import { PROFILE } from "@/app/constants/resume";

@injectable()
export class StaticProfileRepository implements IProfileRepository {
  async get(): Promise<Profile> {
    return PROFILE;
  }
}
