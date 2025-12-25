// Demo-specific utilities for the shape morphing example
// Delete this file when starting your own project

import type { Shape } from "./constants";

// SVG paths - ALL with the exact same structure for smooth morphing
// Each path has: M + 4 cubic bezier curves (C) + Z
export function getShapePath(shape: Shape): string {
  switch (shape) {
    case "circle":
      // Circle: 4 bezier curves
      return "M 50,10 C 70,10 90,30 90,50 C 90,70 70,90 50,90 C 30,90 10,70 10,50 C 10,30 30,10 50,10 Z";
    case "triangle":
      // Triangle: same structure (4 bezier curves)
      return "M 50,10 C 60,10 85,70 85,75 C 85,80 70,90 50,90 C 30,90 15,80 15,75 C 15,70 40,10 50,10 Z";
    default: // square
      // Square: same structure (4 bezier curves)
      return "M 50,10 C 75,10 90,25 90,50 C 90,75 75,90 50,90 C 25,90 10,75 10,50 C 10,25 25,10 50,10 Z";
  }
}
