import { cn } from "@/lib/utils";

export type Logo = {
  src?: string;
  srcDark?: string;
  initials?: string;
  bare?: boolean;
};

const sizes = {
  sm: "size-11 rounded-xl text-[13px]",
  md: "size-12 rounded-xl text-sm",
  lg: "size-20 rounded-2xl text-xl",
} as const;

export function LogoTile({
  logo,
  size = "md",
  lazy = true,
  className,
}: {
  logo: Logo;
  size?: keyof typeof sizes;
  lazy?: boolean;
  className?: string;
}) {
  const tile = cn(
    "flex shrink-0 items-center justify-center overflow-hidden border",
    sizes[size],
    className
  );
  const loading = lazy ? "lazy" : "eager";
  if (logo.src) {
    return (
      <span
        className={cn(tile, !logo.bare && "bg-white p-1.5", logo.srcDark && "dark:bg-[#111418]")}
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo.src}
          alt=""
          width={48}
          height={48}
          loading={loading}
          className={cn(
            logo.bare ? "size-full object-cover" : "size-full object-contain",
            logo.srcDark && "dark:hidden"
          )}
        />
        {logo.srcDark ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo.srcDark}
            alt=""
            width={48}
            height={48}
            loading={loading}
            className="hidden size-full object-contain dark:block"
          />
        ) : null}
      </span>
    );
  }
  return (
    <span
      className={cn(
        tile,
        "bg-white font-mono font-bold tracking-tight text-[#111418] dark:bg-[#111418] dark:text-white"
      )}
      aria-hidden
    >
      {logo.initials}
    </span>
  );
}
