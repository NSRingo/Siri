import { defineConfig } from "@nsnanocat/arguments-builder";
import { siri, spotlight, storage, logLevel, output, searchOutput, spotlightOutput } from "./arguments-builder.full.config.ts";

const searchArgs = [...spotlight, ...storage, ...logLevel];

export default defineConfig([
    { output, args: [...siri, ...storage, ...logLevel] },
    { output: searchOutput, args: searchArgs },
    { output: spotlightOutput, args: searchArgs },
]);
