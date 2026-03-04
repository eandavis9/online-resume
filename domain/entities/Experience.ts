export interface Experience {
  id: string;
  role: string;
  company: string;
  start_date: string;
  end_date: string | null;
  role_summary: string;
  responsibilities: string[];
}
