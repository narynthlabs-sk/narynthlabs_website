"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";
import { editorialClasses as styles } from "@/components/editorial/classes";

type EdRevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Scroll reveal for the editorial homepage block only. Separate from the
 * shared `Reveal` so the new sections own their timing and masking without
 * touching the preserved hero, about or footer.
 */
export function EdReveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  id,
}: EdRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      id={id}
      ref={ref as Ref<HTMLElement>}
      className={`${styles.reveal} ${className}`}
      data-visible={visible ? "true" : "false"}
      style={{ "--ed-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
