/**
 *
 * Background component with a subtle grid pattern.
 * Supports light and dark themes.
 *
 * @example
 * ```tsx
 * <Background theme="dark">
 *   <YourContent />
 * </Background>
 * ```
 */

import { cn } from "@/lib/utils";

interface BackgroundProps {
  children?: React.ReactNode;
  theme?: "light" | "dark";
}

export const Background = ({ children, theme = "light" }: BackgroundProps) => {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0">
        <div
          className={cn(
            "absolute inset-0 -z-10 h-full w-full bg-size-[16px_16px]",
            theme === "dark"
              ? "bg-gray-900 bg-[radial-gradient(#374151_1px,transparent_1px)]"
              : "bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)]"
          )}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};
