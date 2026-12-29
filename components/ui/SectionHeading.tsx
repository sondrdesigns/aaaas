import * as React from "react";
import { cn } from "@/lib/utils";

const SectionHeading = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & {
    subtitle?: string;
    alignment?: "left" | "center";
    tone?: "light" | "dark";
  }
>(
  (
    { className, subtitle, alignment = "left", tone = "light", children, ...props },
    ref
  ) => (
    <div
      className={cn(
        "mb-10",
        alignment === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {subtitle && (
        <span
          className={cn(
            "label block mb-4",
            tone === "dark" ? "text-brass" : "text-brass-deep"
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        ref={ref}
        className={cn(
          "text-3xl md:text-[2.6rem] leading-[1.1]",
          tone === "dark" ? "text-paper" : "text-brand-primary"
        )}
        {...props}
      >
        {children}
      </h2>
    </div>
  )
);
SectionHeading.displayName = "SectionHeading";

export { SectionHeading };
