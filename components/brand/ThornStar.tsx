import type { CSSProperties, SVGProps } from "react";

import { THORN_STAR_FLARE, THORN_STAR_FULL, THORN_STAR_SMALL } from "./thorn-star-paths";

/**
 * Thorn Star (Өргөс) — Davakashi's logo mark.
 *
 * Monochrome by design: every shape uses `currentColor`,
 * so set the colour with CSS `color` (e.g. `color: var(--text)`).
 *
 * - variant="small" → below 40px (nav, favicon-sized spots)
 * - variant="full"  → 40px and up (intro, hero, footer, OG image)
 * - animated        → intro sequence (needs thorn-star.css):
 *                     spin-down, arms whip out long-first, barbs pop,
 *                     hairlines etch in, shockwave ring + light flare, glow settles.
 * - title           → pass only when the mark is the only content of a
 *                     link/button; otherwise it is decorative (aria-hidden)
 */
export type ThornStarProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox"> & {
  variant?: "full" | "small";
  size?: number | string;
  animated?: boolean;
  title?: string;
};

/** Long arms (0, 2, 4) land first, then the short ones (1, 3, 5). */
const ARM_ORDER = [0, 3, 1, 4, 2, 5];

const vars = (v: Record<string, number>) => v as CSSProperties;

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

      {animated ? (
        <g className="thorn-star__fx" fill="none" stroke="currentColor">
          <circle
            className="thorn-star__ring"
            cx="200"
            cy="200"
            r="200"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            className="thorn-star__ring thorn-star__ring--echo"
            cx="200"
            cy="200"
            r="200"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ) : null}

      <g className="thorn-star__body">
        {paths.arms.map((arm, i) => (
          <g key={i} className="thorn-star__arm" style={vars({ "--i": ARM_ORDER[i] })}>
            <path className="thorn-star__blade" d={arm.blade} />
            {arm.barbs.map((d, j) => (
              <path key={`b${j}`} className="thorn-star__barb" style={vars({ "--j": j })} d={d} />
            ))}
            {arm.hair.map((d, j) => (
              <path key={`h${j}`} className="thorn-star__hair" pathLength={1} d={d} />
            ))}
          </g>
        ))}
        <g className="thorn-star__core">
          {paths.core.map((d, j) => (
            <path key={j} d={d} />
          ))}
        </g>
      </g>

      {animated ? (
        <g className="thorn-star__fx">
          <path className="thorn-star__flare thorn-star__flare--h" d={THORN_STAR_FLARE[0]} />
          <path className="thorn-star__flare thorn-star__flare--v" d={THORN_STAR_FLARE[1]} />
        </g>
      ) : null}
    </svg>
  );
}

export default ThornStar;
