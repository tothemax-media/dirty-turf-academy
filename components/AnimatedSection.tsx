"use client";
import { useInView } from "@/hooks/useInView";
import { CSSProperties, ReactNode } from "react";

type Animation = "fadeUp" | "fadeIn" | "slideLeft" | "slideRight";

interface AnimatedSectionProps {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
  threshold?: number;
}

const transforms: Record<Animation, string> = {
  fadeUp: "translateY(32px)",
  fadeIn: "none",
  slideLeft: "translateX(-40px)",
  slideRight: "translateX(40px)",
};

export default function AnimatedSection({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 700,
  className = "",
  style = {},
  threshold = 0.15,
}: AnimatedSectionProps) {
  const { ref, inView } = useInView({ threshold, triggerOnce: true });

  const hidden: CSSProperties = {
    opacity: 0,
    transform: transforms[animation],
    transition: `opacity ${duration}ms ease, transform ${duration}ms ease`,
    transitionDelay: `${delay}ms`,
  };

  const visible: CSSProperties = {
    opacity: 1,
    transform: "none",
    transition: `opacity ${duration}ms ease, transform ${duration}ms ease`,
    transitionDelay: `${delay}ms`,
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, ...(inView ? visible : hidden) }}
    >
      {children}
    </div>
  );
}
