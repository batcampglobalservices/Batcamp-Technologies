"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A product screenshot that sits in greyscale — in keeping with the
 * monochrome system — and blooms into colour on hover, or, on touch
 * devices, when it reaches the centre of the screen.
 */
export function ProductShot({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  position = "top",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: "top" | "center";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const centred = useInView(ref, { margin: "-38% 0px -38% 0px" });
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    const update = () => setTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div ref={ref} data-active={touch && centred} className={cn("group/shot relative h-full w-full", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "object-cover grayscale transition-[filter,transform] duration-[1.2s] ease-[var(--ease-out-expo)]",
          "group-hover:grayscale-0 group-data-[active=true]/shot:grayscale-0",
          position === "top" ? "object-top" : "object-center",
        )}
      />
    </div>
  );
}
