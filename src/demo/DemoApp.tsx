/**
 * Demo-specific component: Shape Morphing Example
 *
 * This is a demonstration of what you can build with this starter.
 * Feel free to DELETE the entire /demo folder when starting your own project.
 *
 * This demo showcases:
 * - SVG shape morphing with smooth transitions
 * - Tweakpane integration for live parameter control
 * - View Transitions API usage
 * - Dark/Light theme switching
 */

import { Background } from "@/components/Background";
import { TweakpanePanel } from "@/components/TweakpanePanel";
import { getShapePath } from "./utils";
import { useDemoControls } from "./useDemoControls";
import { MORPH_TRANSITION } from "./constants";
import { cn } from "@/lib/utils";
import {
  getHeadingColor,
  getSubtextColor,
  getDescriptionColor,
  getMonoColor,
} from "@/lib/theme";

export const DemoApp = () => {
  const { params, currentShape, handleShapeMorph, configureTweakpane } =
    useDemoControls();

  const isDark = params.theme === "dark";

  return (
    <>
      {/* Tweakpane Panel - Reusable component from /components */}
      <TweakpanePanel title="Lab Controls" onInit={configureTweakpane} />

      <Background theme={params.theme}>
        {/* Main Content */}
        <div className="flex items-center justify-center min-h-screen p-8">
          <div className="text-center space-y-12">
            <div>
              <h1
                className={cn(
                  "text-5xl font-bold mb-4 transition-colors",
                  getHeadingColor(isDark)
                )}
              >
                Lab Starter Template
              </h1>

              <p
                className={cn(
                  "text-lg transition-colors",
                  getSubtextColor(isDark)
                )}
              >
                A boilerplate for creative coding experiments
              </p>
            </div>

            {/* SVG Demo */}
            <div className="flex justify-center items-center min-h-75">
              <svg
                role="img"
                aria-label={`${currentShape} shape`}
                viewBox="0 0 100 100"
                className="w-32 h-32 drop-shadow-2xl transition-transform duration-300"
                style={{
                  transform: `scale(${params.scale}) rotate(${params.rotation}deg)`,
                }}
              >
                <path
                  d={getShapePath(currentShape)}
                  fill={params.color}
                  style={{
                    transition: MORPH_TRANSITION,
                  }}
                />
              </svg>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleShapeMorph}
                aria-label="Morph shape to next form"
                style={{ backgroundColor: params.color }}
                className="px-6 py-3 rounded-lg text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 min-w-50"
              >
                Morph Shape
              </button>
            </div>

            <div
              className={cn(
                "text-sm transition-colors max-w-md mx-auto",
                getDescriptionColor(isDark)
              )}
            >
              <p className="mb-2">
                Click the button to see smooth SVG morphing in action
              </p>
              <p>
                Use the controls panel (top right) to customize colors, scale,
                and rotation
              </p>
            </div>

            <div
              className={cn(
                "text-xs font-mono transition-colors",
                getMonoColor(isDark)
              )}
            >
              Current shape: {currentShape}
            </div>
          </div>
        </div>
      </Background>
    </>
  );
};
