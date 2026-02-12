import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    red: "#D32F2F", // Medical Red
                    dark: "#B71C1C", // Darker Red for hover/accents
                    light: "#FFCDD2", // Light Red for backgrounds
                },
            },
        },
    },
    plugins: [],
};
export default config;
