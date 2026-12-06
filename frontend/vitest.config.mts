import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({

    resolve: {
        alias: {
            "@": path.resolve(
                import.meta.dirname,
                "./src"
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
                "json-summary",
            ],

            include: [
                "src/lib/insights/**/*.ts",
                "src/lib/categories/**/*.ts",
                "src/lib/export/**/*.ts",
            ],

            exclude: [
                "**/*.test.ts",
                "**/__tests__/**",
            ],

            thresholds: {
                statements: 90,
                branches: 80,
                functions: 90,
                lines: 90,
            },

        },

    },

});