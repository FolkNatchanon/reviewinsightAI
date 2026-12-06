import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
    resolve: {
        alias: {
            "@": fileURLToPath(
                new URL("./src", import.meta.url)
            ),
        },
    },

    test: {
        environment: "node",

        include: [
            "src/**/*.test.ts",
        ],

        coverage: {
            provider: "v8",

            reporter: [
                "text",
                "html",
            ],

            include: [
                "src/lib/insights/**/*.ts",
            ],

            exclude: [
                "**/*.test.ts",
                "**/__tests__/**",
            ],

            reportsDirectory: "./coverage",
            thresholds: {
                statements: 90,
                branches: 80,
                functions: 90,
                lines: 90,
            },
        },
    },
});