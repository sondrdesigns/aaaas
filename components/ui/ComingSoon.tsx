import { cn } from "@/lib/utils";

/** Red-seal style stamp for anything not yet confirmed. */
export function ComingSoon({
  children = "Coming soon",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "label inline-block -rotate-2 border border-seal/70 text-seal px-2 py-[3px] text-[0.64rem] leading-none whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Inline placeholder for a missing fact, e.g. dates or tuition. */
export function Pending({
  className,
  children = "Coming soon",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <span className={cn("italic text-text-muted", className)}>{children}</span>
  );
}
