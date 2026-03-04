import type { Profile } from "@/domain/entities/Profile";

export interface IProfileService {
  getProfile(): Promise<Profile | null>;
}
