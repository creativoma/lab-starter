/**
 * Demo-specific hook for Tweakpane controls
 * This contains all the logic and configuration for the shape morphing demo.
 * DELETE this file when starting your own project.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import type { Pane } from "tweakpane";
import {
  SHAPES,
  type Shape,
  SCALE_MIN,
  SCALE_MAX,
  SCALE_STEP,
  ROTATION_MIN,
  ROTATION_MAX,
  ROTATION_STEP,
} from "./constants";
import { withViewTransition } from "@/lib/utils";

interface DemoParams {
  theme: "light" | "dark";
  scale: number;
  rotation: number;
  color: string;
}

export const useDemoControls = () => {
  const [currentShape, setCurrentShape] = useState<Shape>("square");
  const currentShapeRef = useRef<Shape>(currentShape);
  const [params, setParams] = useState<DemoParams>({
    theme: "light",
    scale: 1,
    rotation: 0,
    color: "#3b82f6",
  });

  // Keep ref in sync with state
  useEffect(() => {
    currentShapeRef.current = currentShape;
  }, [currentShape]);

  const handleShapeMorph = useCallback(() => {
    const currentIndex = SHAPES.indexOf(currentShapeRef.current);
    const nextShape = SHAPES[(currentIndex + 1) % SHAPES.length];

    withViewTransition(() => {
      setCurrentShape(nextShape);
    });
  }, []); // No dependencies - uses ref instead

  // Configuration function for the TweakpanePanel
  const configureTweakpane = useCallback(
    (pane: Pane) => {
      // Create a local params object for Tweakpane bindings
      const tweakpaneParams = {
        theme: params.theme,
        scale: params.scale,
        rotation: params.rotation,
        color: params.color,
      };

      // Theme control
      pane
        .addBinding(tweakpaneParams, "theme", {
          options: {
            Light: "light",
            Dark: "dark",
          },
        })
        .on("change", (event) => {
          withViewTransition(() => {
            setParams((prev) => ({ ...prev, theme: event.value }));
          });
        });

      // Scale control
      pane
        .addBinding(tweakpaneParams, "scale", {
          min: SCALE_MIN,
          max: SCALE_MAX,
          step: SCALE_STEP,
        })
        .on("change", (event) => {
          setParams((prev) => ({ ...prev, scale: event.value }));
        });

      // Rotation control
      pane
        .addBinding(tweakpaneParams, "rotation", {
          min: ROTATION_MIN,
          max: ROTATION_MAX,
          step: ROTATION_STEP,
        })
        .on("change", (event) => {
          setParams((prev) => ({ ...prev, rotation: event.value }));
        });

      // Color picker
      pane
        .addBinding(tweakpaneParams, "color", {
          picker: "inline",
          expanded: true,
        })
        .on("change", (event) => {
          withViewTransition(() => {
            setParams((prev) => ({ ...prev, color: event.value }));
          });
        });

      // Separator
      pane.addBlade({
        view: "separator",
      });

      // Morph button
      pane
        .addButton({
          title: "Morph Shape",
        })
        .on("click", handleShapeMorph);
    },
    [params, handleShapeMorph]
  );

  return {
    params,
    currentShape,
    handleShapeMorph,
    configureTweakpane,
  };
};
