import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[#4b5a53] mb-5">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <span className="text-[#9aa7a0]">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-[#2d5a43] hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#16231d]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
