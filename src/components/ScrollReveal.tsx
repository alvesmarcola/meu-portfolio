import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import styled from "styled-components";

const RevealContainer = styled.div`
  min-width: 0;
  transition:
    opacity 450ms ease,
    transform 450ms cubic-bezier(0.2, 0.65, 0.3, 1);

  &[data-visible="false"] {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
    pointer-events: none;
  }

  &[data-visible="true"] {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  &[data-visible="true"][data-delay] {
    transition-delay: var(--reveal-delay, 0ms);
  }

  &[data-visible="false"][data-delay] {
    transition-delay: 0ms;
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    &[data-visible="false"],
    &[data-visible="true"] {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
`;

type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
};

export function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState<boolean | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "24px 0px", threshold: 0.01 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealContainer
      ref={rootRef}
      data-visible={isVisible ?? undefined}
      data-delay={delay > 0 ? "" : undefined}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </RevealContainer>
  );
}
