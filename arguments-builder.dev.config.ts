import { defineConfig } from "@nsnanocat/arguments-builder";
import { siri, spotlightFull, storage, logLevel } from "./arguments-builder.full.config.ts";

export default defineConfig([
    {
        output: {
            surge: {
                path: "./dist/iRingo.Siri.dev.sgmodule",
                template: "./template/Siri/surge.dev.handlebars",
            },
            loon: {
                path: "./dist/iRingo.Siri.dev.plugin",
                template: "./template/Siri/loon.dev.handlebars",
            },
            customItems: [
                {
                    path: "./dist/iRingo.Siri.dev.snippet",
                    template: "./template/Siri/quantumultx.dev.handlebars",
                },
                {
                    path: "./dist/iRingo.Siri.dev.stoverride",
                    template: "./template/Siri/stash.dev.handlebars",
                },
            ],
            boxjs: {
                path: "./dist/iRingo.Siri.dev.boxjs.json",
                scope: "@iRingo.Siri.Settings",
            },
        },
        args: [...siri, ...storage, ...logLevel],
    },
    {
        output: {
            surge: {
                path: "./dist/iRingo.Search.dev.sgmodule",
                template: "./template/Search/surge.dev.handlebars",
            },
            loon: {
                path: "./dist/iRingo.Search.dev.plugin",
                template: "./template/Search/loon.dev.handlebars",
            },
            customItems: [
                {
                    path: "./dist/iRingo.Search.dev.snippet",
                    template: "./template/Search/quantumultx.dev.handlebars",
                },
                {
                    path: "./dist/iRingo.Search.dev.stoverride",
                    template: "./template/Search/stash.dev.handlebars",
                },
            ],
            boxjs: {
                path: "./dist/iRingo.Search.dev.boxjs.json",
                scope: "@iRingo.Spotlight.Settings",
            },
        },
        args: [...spotlightFull, ...storage, ...logLevel],
    },
    {
        output: {
            surge: {
                path: "./dist/iRingo.Spotlight.dev.sgmodule",
                template: "./template/Spotlight/surge.dev.handlebars",
            },
            loon: {
                path: "./dist/iRingo.Spotlight.dev.plugin",
                template: "./template/Spotlight/loon.dev.handlebars",
            },
            customItems: [
                {
                    path: "./dist/iRingo.Spotlight.dev.stoverride",
                    template: "./template/Spotlight/stash.dev.handlebars",
                },
            ],
            boxjs: {
                path: "./dist/iRingo.Spotlight.dev.boxjs.json",
                scope: "@iRingo.Spotlight.Settings",
            },
        },
        args: [...spotlightFull, ...storage, ...logLevel],
    },
]);
