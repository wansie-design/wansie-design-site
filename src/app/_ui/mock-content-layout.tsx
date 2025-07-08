import {
  Placeholder,
  PlaceholderList,
} from "@/shared/design-system/placeholder";

export function MockContentLayout({
  n,
  className,
}: {
  n: number;
  className?: string;
}) {
  return (
    <PlaceholderList className={className}>
      {Array.from({ length: n }).map((_, i) => {
        const num = i + 1;

        return (
          <Placeholder key={i} className="h-12">
            Dummy content ({num} / {n})
          </Placeholder>
        );
      })}
    </PlaceholderList>
  );
}
