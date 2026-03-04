interface SectionHeadingProps {
  children: React.ReactNode;
}

export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200">
      {children}
    </h2>
  );
}
