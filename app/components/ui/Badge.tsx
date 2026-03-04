interface BadgeProps {
  label: string;
}

export function Badge({ label }: BadgeProps) {
  return (
    <span className="inline-block bg-gray-100 text-gray-700 text-sm px-2 py-0.5 rounded mr-1 mb-1">
      {label}
    </span>
  );
}
