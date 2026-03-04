import type { SupabaseClient } from "@supabase/supabase-js";
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";
import type { Experience } from "@/domain/entities/Experience";

export class SupabaseExperienceRepository implements IExperienceRepository {
  constructor(private readonly client: SupabaseClient) {}

  async getAll(): Promise<Experience[]> {
    const { data, error } = await this.client
      .from("experience")
      .select("*")
      .order("start_date", { ascending: false });

    if (error) {
      console.error("[SupabaseExperienceRepository.getAll]", error.message);
      return [];
    }

    return (data ?? []).map((row) => ({
      ...row,
      responsibilities: Array.isArray(row.responsibilities)
        ? row.responsibilities
        : [],
    })) as Experience[];
  }

  async getById(id: string): Promise<Experience | null> {
    const { data, error } = await this.client
      .from("experience")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("[SupabaseExperienceRepository.getById]", error.message);
      return null;
    }

    return data as Experience;
  }
}
