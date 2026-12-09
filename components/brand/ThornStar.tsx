import type { CSSProperties, SVGProps } from "react";

import { THORN_STAR_FULL, THORN_STAR_SMALL } from "./thorn-star-paths";

/**
 * Thorn Star (Өргөс) — Davakashi's logo mark.
 *
 * Monochrome by design: every path inherits `fill="currentColor"`,
 * so set the colour with CSS `color` (e.g. `color: var(--text)`).
 *
 * - variant="small" → below 40px (nav, favicon-sized spots)
 * - variant="full"  → 40px and up (intro, hero, footer, OG image)
 * - animated        → staggered build-in for the intro screen
 *                     (needs the classes from thorn-star.css)
 * - title           → pass only when the mark is the only content of a
 *                     link/button; otherwise it is decorative (aria-hidden)
 */
export type ThornStarProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox"> & {
  variant?: "full" | "small";
  size?: number | string;
  animated?: boolean;
  title?: string;
};

export function ThornStar({
  variant = "full",
  size = 24,
  animated = false,
  title,
  className,
  ...rest
}: ThornStarProps) {
  const paths = variant === "small" ? THORN_STAR_SMALL : THORN_STAR_FULL;
  const classes = ["thorn-star", animated ? "thorn-star--intro" : null, className].filter(Boolean).join(" ");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      width={size}
      height={size}
      fill="currentColor"
      className={classes}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths.arms.map((arm, i) => (
        <g key={i} className="thorn-star__arm" style={{ "--i": i } as CSSProperties}>
          {arm.map((d, j) => (
            <path key={j} d={d} />
          ))}
        </g>
      ))}
      <g className="thorn-star__core">
        {paths.core.map((d, j) => (
          <path key={j} d={d} />
        ))}
      </g>
    </svg>
  );
}

export default ThornStar;
