import Link from "next/link";

export function BrandLogo({
  href = "/",
  dark = false,
  subtitle,
}: {
  href?: string;
  dark?: boolean;
  subtitle?: string;
}) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 group">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm ring-2 ring-gold-400/50 group-hover:bg-brand-800 transition">
        <span className="text-base font-extrabold tracking-tight">D</span>
      </div>
      <div className="leading-tight">
        <div
          className={`text-base font-extrabold tracking-tight ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          Dan <span className="text-gold-500">Project</span>
        </div>
        {subtitle && (
          <div className={`text-[11px] font-medium ${dark ? "text-brand-200" : "text-[#5c7066]"}`}>
            {subtitle}
          </div>
        )}
      </div>
    </Link>
  );
}
