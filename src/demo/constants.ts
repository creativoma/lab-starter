// Demo-specific constants for the shape morphing example
// Delete this file when starting your own project

export type Shape = "square" | "circle" | "triangle";

export const SHAPES: Shape[] = ["square", "circle", "triangle"];

// SVG morph transition
export const MORPH_TRANSITION = "d 0.8s cubic-bezier(0.4, 0, 0.2, 1)";

// Control ranges
export const SCALE_MIN = 0.5;
export const SCALE_MAX = 2;
export const SCALE_STEP = 0.1;

export const ROTATION_MIN = 0;
export const ROTATION_MAX = 360;
export const ROTATION_STEP = 1;
