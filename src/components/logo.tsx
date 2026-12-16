import Link from "next/link";

export function Logo({
  className = "h-11 w-11",
  withText = true,
  textClassName = "",
}: {
  className?: string;
  withText?: boolean;
  textClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${textClassName}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.svg"
        alt="S.V. Academy logo"
        className={`${className} shrink-0 object-contain`}
        width={120}
        height={132}
      />
      {withText ? (
        <span className="leading-none">
          <span className="font-display block text-[1.18rem] font-semibold tracking-[0.06em] text-heading">
            S.V. ACADEMY
          </span>
          <span className="mt-1.5 block font-numeric text-[0.55rem] tracking-[0.28em] text-sage">
            NAGPUR
          </span>
        </span>
      ) : null}
    </span>
  );
}

export function LogoLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="S.V. Academy — Home" className={`inline-flex ${className}`}>
      <Logo />
    </Link>
  );
}