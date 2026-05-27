import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  variant?: "up" | "down" | "left" | "right" | "scale" | "fade";
  delay?: number;       // Transition delay in ms
  duration?: number;    // Transition duration in ms (default: 1000ms)
  threshold?: number;   // Intersection trigger threshold (default: 0.1)
  once?: boolean;       // Animate only once (default: true)
  className?: string;   // Custom CSS class names
}

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 1400,
  threshold = 0.1,
  once = true,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsIntersecting(false);
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [once, threshold]);

  let transformStyle = "";
  switch (variant) {
    case "up":
      transformStyle = isIntersecting ? "translateY(0)" : "translateY(24px)";
      break;
    case "down":
      transformStyle = isIntersecting ? "translateY(0)" : "translateY(-24px)";
      break;
    case "left":
      transformStyle = isIntersecting ? "translateX(0)" : "translateX(-24px)";
      break;
    case "right":
      transformStyle = isIntersecting ? "translateX(0)" : "translateX(24px)";
      break;
    case "scale":
      transformStyle = isIntersecting ? "scale(1)" : "scale(0.98)";
      break;
    case "fade":
    default:
      transformStyle = "none";
      break;
  }

  const style: React.CSSProperties = {
    opacity: isIntersecting ? 1 : 0,
    transform: transformStyle,
    transition: `opacity ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1), transform ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
    transitionDelay: `${delay}ms`,
    willChange: "transform, opacity",
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
