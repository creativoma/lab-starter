/**
 *
 * These are generic utility functions for your projects.
 * Add your own utilities here as needed!
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with proper conflict resolution
 * Uses clsx for conditional classes + tailwind-merge for deduplication
 *
 * @example
 * cn("px-2 py-1", condition && "bg-blue-500", "px-4") // => "py-1 bg-blue-500 px-4"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Helper to wrap state updates in View Transitions API
 * Falls back gracefully if the browser doesn't support it or if an error occurs
 *
 * @example
 * withViewTransition(() => {
 *   setState(newValue);
 * });
 */
export function withViewTransition(updateFn: () => void) {
  if (!document.startViewTransition) {
    updateFn();
    return;
  }

  try {
    document.startViewTransition(() => {
      updateFn();
    });
  } catch (error) {
    console.warn("View transition failed, applying update immediately:", error);
    updateFn();
  }
}
