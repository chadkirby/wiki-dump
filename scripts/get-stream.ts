#! /usr/bin/env -S node --no-warnings --experimental-transform-types

import { parseArgs } from "node:util";
import { glob } from "node:fs/promises";
import { DUMP_DIR } from "./config.ts";

const { values, positionals } = parseArgs({
  options: {
    listStreams: { type: "boolean", short: "l" },
  },
  allowPositionals: true,
});

const inputFile = positionals[0];
if (!inputFile) {
  console.error("No input file specified");
  process.exit(1);
}

if (values.listStreams) {
  // List all available streams
  const streamFiles = await glob(`${DUMP_DIR}/*.txt*.bz2`);
  console.log("Available streams:");
  streamFiles.forEach(file => console.log(` - ${file}`));
}

