import type { SupabaseClient } from "@supabase/supabase-js";
import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { Profile } from "@/domain/entities/Profile";

export class SupabaseProfileRepository implements IProfileRepository {
  constructor(private readonly client: SupabaseClient) {}

  async get(): Promise<Profile | null> {
    const { data, error } = await this.client
      .from("profile")
      .select("*")
      .limit(1)
      .single();

    if (error) {
      console.error("[SupabaseProfileRepository.get]", error.message);
      return null;
    }

    return data as Profile;
  }
}
