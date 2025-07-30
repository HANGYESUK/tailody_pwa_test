export interface ChartColor {
  stroke: string;
  gradientStart: string;
  gradientEnd: string;
}

export type ChartColorName = "ORANGE" | "GREEN" | "BLUE" | "PURPLE" | "YELLOW";

export const CHART_COLOR: Record<ChartColorName, ChartColor> = {
  ORANGE: {
    stroke: "#FFA500",
    gradientStart: "#FFA500",
    gradientEnd: "#FFFFFF",
  },
  GREEN: {
    stroke: "#4CAF50",
    gradientStart: "#4CAF50",
    gradientEnd: "#FFFFFF",
  },
  BLUE: {
    stroke: "#2196F3",
    gradientStart: "#2196F3",
    gradientEnd: "#FFFFFF",
  },
  PURPLE: {
    stroke: "#9C27B0",
    gradientStart: "#9C27B0",
    gradientEnd: "#FFFFFF",
  },
  YELLOW: {
    stroke: "#FFEB3B",
    gradientStart: "#FFEB3B",
    gradientEnd: "#FFFFFF",
  },
} as const;
