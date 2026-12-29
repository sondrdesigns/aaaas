import { Pending } from "@/components/ui/ComingSoon";

/** Definition-list "fact sheet" for program details; blanks read as Coming soon. */
export function FactSheet({
  items,
}: {
  items: { label: string; value?: string }[];
}) {
  return (
    <dl className="border-t border-brand-primary">
      {items.map((d) => (
        <div
          key={d.label}
          className="grid grid-cols-5 gap-4 py-3.5 border-b border-rule"
        >
          <dt className="label col-span-2 text-text-muted pt-1">{d.label}</dt>
          <dd className="col-span-3 text-brand-primary">
            {d.value ? d.value : <Pending />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
