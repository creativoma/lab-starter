/**
 * Theme color helpers
 * Returns Tailwind CSS color classes based on theme mode
 */

export const getHeadingColor = (isDark: boolean) =>
  isDark ? "text-white" : "text-gray-900";

export const getSubtextColor = (isDark: boolean) =>
  isDark ? "text-gray-300" : "text-gray-600";

export const getDescriptionColor = (isDark: boolean) =>
  isDark ? "text-gray-400" : "text-gray-500";

export const getMonoColor = (isDark: boolean) =>
  isDark ? "text-gray-500" : "text-gray-400";
