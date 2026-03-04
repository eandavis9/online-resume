interface DateRangeProps {
  startDate: string;
  endDate: string | null;
}

export function DateRange({ startDate, endDate }: DateRangeProps) {
  const formatted = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });

  return (
    <p className="text-sm text-gray-500">
      {formatted(startDate)} &ndash;{" "}
      {endDate ? formatted(endDate) : "Present"}
    </p>
  );
}
