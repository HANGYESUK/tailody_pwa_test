export default {
  darkMode: ["class"],
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./.storybook/**/*.{js,jsx,ts,tsx}",
  ],
  safelist: [
    // 테마
    "customer-theme",
    "manager-theme",

    // 기본 테마 색상
    "bg-border",
    "text-border",
    "border-border",
    "bg-input",
    "text-input",
    "border-input",
    "bg-ring",
    "text-ring",
    "border-ring",
    "bg-background",
    "text-background",
    "bg-foreground",
    "text-foreground",

    // Primary 색상
    "bg-primary",
    "text-primary",
    "border-primary",
    "bg-primary-foreground",
    "text-primary-foreground",
    "group-data-[state=checked]:bg-primary",
    "group-data-[state=checked]:text-primary",
    "group-data-[state=checked]:border-primary",
    "data-[state=active]:bg-primary",
    "data-[state=active]:text-primary",
    "data-[state=active]:bg-blue-50",
    "data-[state=active]:bg-blue-100",
    "data-[state=active]:bg-blue-200",
    "data-[state=active]:bg-blue-300",
    "data-[state=active]:bg-blue-400",
    "data-[state=active]:bg-blue-500",

    // Orange 색상
    "bg-orange",
    "text-orange",
    "border-orange",
    "bg-orange-foreground",
    "text-orange-foreground",

    // Secondary 색상
    "bg-secondary",
    "text-secondary",
    "border-secondary",
    "bg-secondary-foreground",
    "text-secondary-foreground",

    // Destructive 색상
    "bg-destructive",
    "text-destructive",
    "border-destructive",
    "bg-destructive-foreground",
    "text-destructive-foreground",

    // Muted 색상
    "bg-muted",
    "text-muted",
    "border-muted",
    "bg-muted-foreground",
    "text-muted-foreground",

    // Accent 색상
    "bg-accent",
    "text-accent",
    "border-accent",
    "bg-accent-foreground",
    "text-accent-foreground",

    // Popover 색상
    "bg-popover",
    "text-popover",
    "border-popover",
    "bg-popover-foreground",
    "text-popover-foreground",

    // Card 색상
    "bg-card",
    "text-card",
    "border-card",
    "bg-card-foreground",
    "text-card-foreground",

    // Chart 색상
    ...[1, 2, 3, 4, 5].map((n) => `bg-chart-${n}`),
    ...[1, 2, 3, 4, 5].map((n) => `text-chart-${n}`),

    // Neutral 색상
    ...[50, 100, 200, 300, 400, 500, 600, 700]
      .map((n) => [
        `bg-neutral-${n}`,
        `text-neutral-${n}`,
        `border-neutral-${n}`,
      ])
      .flat(),

    // Brand 색상
    ...[50, 100, 200, 300, 400, 500, 600, 700]
      .map((n) => [`bg-brand-${n}`, `text-brand-${n}`, `border-brand-${n}`])
      .flat(),

    // Orange 색상
    ...[50, 100, 200, 300, 400, 500, 600, 700]
      .map((n) => [`bg-orange-${n}`, `text-orange-${n}`, `border-orange-${n}`])
      .flat(),

    // Blue 색상
    ...[50, 100, 200, 300, 400, 500, 600, 700]
      .map((n) => [`bg-blue-${n}`, `text-blue-${n}`, `border-blue-${n}`])
      .flat(),

    // Success 색상
    ...[50, 100, 200, 300, 400, 500, 600, 700]
      .map((n) => [
        `bg-success-${n}`,
        `text-success-${n}`,
        `border-success-${n}`,
      ])
      .flat(),

    // Danger 색상
    ...[50, 100, 200, 300, 400, 500, 600, 700]
      .map((n) => [`bg-danger-${n}`, `text-danger-${n}`, `border-danger-${n}`])
      .flat(),

    // 필요한 모든 spacing 클래스
    ...Array.from({ length: 24 }, (_, i) => [
      `m-${i}`,
      `mx-${i}`,
      `my-${i}`,
      `mt-${i}`,
      `mr-${i}`,
      `mb-${i}`,
      `ml-${i}`,
      `p-${i}`,
      `px-${i}`,
      `py-${i}`,
      `pt-${i}`,
      `pr-${i}`,
      `pb-${i}`,
      `pl-${i}`,
    ]).flat(),

    ...Array.from({ length: 100 }, (_, i) => [
      `mb-${i}`,
      `pb-${i}`,
      `mt-${i}`,
      `pt-${i}`,
      `ml-${i}`,
      `pl-${i}`,
      `mr-${i}`,
      `pr-${i}`,
    ]).flat(),

    // Border Radius
    "rounded-lg",
    "rounded-md",
    "rounded-sm",

    // 자주 사용되는 상태 클래스
    "hover:bg-primary",
    "hover:bg-secondary",
    "hover:bg-destructive",
    "hover:bg-muted",
    "hover:bg-accent",
    "active:bg-primary",
    "active:bg-secondary",
    "focus:ring-2",
    "focus:ring-offset-2",
    "disabled:opacity-50",
    "disabled:pointer-events-none",

    // Dark mode 관련
    "dark:bg-background",
    "dark:text-foreground",
    "dark:border-border",

    // Animation 관련 (tailwindcss-animate 플러그인)
    "animate-in",
    "fade-in",
    "zoom-in",
    "slide-in",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          50: "hsl(var(--primary-50))",
          100: "hsl(var(--primary-100))",
          200: "hsl(var(--primary-200))",
          300: "hsl(var(--primary-300))",
          400: "hsl(var(--primary-400))",
          500: "hsl(var(--primary-500))",
          600: "hsl(var(--primary-600))",
          700: "hsl(var(--primary-700))",
          800: "hsl(var(--primary-800))",
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
        neutral: {
          50: "#F4F4F4",
          100: "#E7E7E7",
          200: "#BBBBBB",
          300: "#7A7A7A",
          400: "#6E6E6E",
          500: "#222222",
          600: "#1F1F1F",
          700: "#181818",
        },
        orange: {
          50: "#FFF5EB",
          100: "#FFE0BF",
          200: "#FFC680",
          300: "#FFB066",
          400: "#FF9A4D",
          500: "#FFA84D",
          600: "#E6953F",
          700: "#B3712E",
        },
        brand: {
          50: "#e9e9e6",
          100: "#d7d7d2",
          200: "#c6c6be",
          300: "#b4b4aa",
          400: "#9a9b88",
          500: "#818166",
          600: "#676844",
          700: "#5c5d3d",
        },
        blue: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        success: {
          50: "#E9F7E7",
          100: "#BCE6B3",
          200: "#9DD98F",
          300: "#6EC85C",
          400: "#52BD3C",
          500: "#27AD0B",
          600: "#239D0A",
          700: "#1C7B08",
        },
        warning: {
          50: "#fff7e5",
          100: "#ffeec5",
          200: "#ffe5a4",
          300: "#ffdc66",
          400: "#ffd228",
          500: "#ecc225",
          600: "#d9b322",
          700: "#c6a31f",
        },
        danger: {
          50: "#FFEAE8",
          100: "#FFBDB8",
          200: "#FF9D96",
          300: "#FF7066",
          400: "#FF5448",
          500: "#FF291A",
          600: "#E82518",
          700: "#B51D12",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
