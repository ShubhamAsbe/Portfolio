import { cn } from "@/lib/cn";

export function TagList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul aria-label="Technologies" className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item} className="rounded-md bg-raised px-2.5 py-1 text-[0.8125rem] text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
