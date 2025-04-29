"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface IdenticonProps {
  seed: string;
  size?: number;
  className?: string;
}

export function Identicon({ seed, size = 40, className }: IdenticonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Generate a deterministic color based on the seed
  const getColor = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Generate hue based on risk appetite if it's in the seed
    let h = 0;
    if (seed.includes("Conservative")) {
      h = 210; // Blue range
    } else if (seed.includes("Moderate")) {
      h = 120; // Green range
    } else if (seed.includes("Aggressive")) {
      h = 30; // Orange range
    } else if (seed.includes("Very Aggressive")) {
      h = 0; // Red range
    } else {
      h = Math.abs(hash) % 360; // Random but deterministic hue
    }

    const s = 65 + (Math.abs(hash) % 25); // 65-90% saturation
    const l = 55 + (Math.abs(hash) % 15); // 55-70% lightness

    return `hsl(${h}, ${s}%, ${l}%)`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Generate a grid pattern based on the seed
    const hash = seed
      .split("")
      .reduce((acc, char) => char.charCodeAt(0) + acc, 0);
    const color = getColor(seed);
    const blockSize = size / 5;

    // Create a mirrored pattern (for symmetry)
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 5; j++) {
        // Determine if this block should be colored
        const shouldFill = (hash + i * j) % 3 === 0;

        if (shouldFill) {
          ctx.fillStyle = color;

          // Draw left side
          ctx.fillRect(i * blockSize, j * blockSize, blockSize, blockSize);

          // Mirror to draw right side (if not center column)
          if (i < 2) {
            ctx.fillRect(
              (4 - i) * blockSize,
              j * blockSize,
              blockSize,
              blockSize,
            );
          }
        }
      }
    }
  }, [seed, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className={cn("rounded-md", className)}
    />
  );
}
