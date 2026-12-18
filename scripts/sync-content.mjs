#!/usr/bin/env node
/**
 * Copies the single source of truth (shared/) into the frontend and backend
 * so both can read content without reaching outside their own project folders.
 */
import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "shared");
const destinations = [
  join(root, "frontend", "content"),
  join(root, "backend", "src", "data", "content"),
];

for (const destination of destinations) {
  await rm(destination, { recursive: true, force: true });
  await mkdir(destination, { recursive: true });
  await cp(source, destination, { recursive: true });
}

console.log(`[sync] shared content copied to ${destinations.length} locations`);
