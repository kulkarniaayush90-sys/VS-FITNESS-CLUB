"use client";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function SmartImage({
  src,
  alt,
  label,
  className,
  imgClassName,
  sizes = "100vw",
  priority,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-soot grain", className)}>
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={cn("object-cover contrast-[1.05] saturate-[0.85]", imgClassName)}
        />
      ) : (
        <div aria-hidden className="absolute inset-0 grid place-items-center bg-soot">
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div className="relative flex flex-col items-center gap-3 px-6 text-center">
            <span className="h-[2px] w-10 bg-accent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-mute">
              {label ?? "VS Fitness Club"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}