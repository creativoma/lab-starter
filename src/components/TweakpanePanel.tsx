/**
 *
 * Generic wrapper for Tweakpane integration.
 * Use this component to add interactive controls to your labs.
 *
 * @example
 * ```tsx
 * <TweakpanePanel
 *   title="Controls"
 *   onInit={(pane) => {
 *     pane.addBinding(params, 'scale', { min: 0, max: 2 });
 *   }}
 * />
 * ```
 */

import { useEffect, useRef } from "react";
import { Pane } from "tweakpane";
import { cn } from "@/lib/utils";
import { Z_INDEX_TWEAKPANE } from "@/constants";

interface TweakpanePanelProps {
  title?: string;
  onInit: (pane: Pane) => void;
  className?: string;
}

export const TweakpanePanel = ({
  title = "Controls",
  onInit,
  className,
}: TweakpanePanelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<Pane | null>(null);
  const onInitRef = useRef(onInit);

  // Keep onInit ref updated
  useEffect(() => {
    onInitRef.current = onInit;
  }, [onInit]);

  useEffect(() => {
    if (!containerRef.current || paneRef.current) return;

    const pane = new Pane({
      title,
      container: containerRef.current,
    });

    // Use the ref to avoid recreating the pane when onInit changes
    onInitRef.current(pane);
    paneRef.current = pane;

    return () => {
      pane.dispose();
      paneRef.current = null;
    };
  }, [title]);

  return (
    <div
      ref={containerRef}
      className={cn("fixed top-4 right-4", className)}
      style={{ zIndex: Z_INDEX_TWEAKPANE }}
    />
  );
};
