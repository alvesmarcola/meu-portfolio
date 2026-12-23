import type { HTMLAttributes } from "react";
import {
  MarqueeContainer,
  MarqueeTrack,
  MarqueeGroup,
  MarqueeItem,
} from "./style";

type InfiniteMarqueeProps = {
  items: string[];
  direction?: "left" | "right";
  /** Duration of one complete loop, in seconds. */
  speed?: number;
  separator?: string;
  className?: string;
  label: string;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

export function InfiniteMarquee({
  items,
  direction = "left",
  speed = 28,
  separator = "✦",
  className,
  label,
  ...sectionProps
}: InfiniteMarqueeProps) {
  if (items.length === 0) return null;

  const safeSpeed = Number.isFinite(speed) && speed > 0 ? speed : 28;

  return (
    <MarqueeContainer
      className={className}
      aria-label={label}
      {...sectionProps}
    >
      <MarqueeTrack $direction={direction} $speed={safeSpeed}>
        <MarqueeGroup>
          {items.map((item, index) => (
            <MarqueeItem key={`${item}-${index}`}>
              <span>{item}</span>
              <span className="separator" aria-hidden="true">
                {separator}
              </span>
            </MarqueeItem>
          ))}
        </MarqueeGroup>
        <MarqueeGroup aria-hidden="true">
          {items.map((item, index) => (
            <MarqueeItem key={`${item}-${index}`}>
              <span>{item}</span>
              <span className="separator">{separator}</span>
            </MarqueeItem>
          ))}
        </MarqueeGroup>
      </MarqueeTrack>
    </MarqueeContainer>
  );
}

export { InfiniteMarquee as Marquee };
