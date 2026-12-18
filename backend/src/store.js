import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = fileURLToPath(new URL("../data", import.meta.url));
const storePath = join(dataDir, "submissions.json");
const emptyStore = { registrations: [], enquiries: [] };

let queue = Promise.resolve();

async function readStore() {
  try {
    const raw = await readFile(storePath, "utf8");
    const parsed = JSON.parse(raw);
    return {
      registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch (error) {
    if (error.code === "ENOENT") return structuredClone(emptyStore);
    throw error;
  }
}

export async function listSubmissions(type) {
  const store = await readStore();
  return store[type];
}

export function addSubmission(type, submission) {
  queue = queue.then(async () => {
    const store = await readStore();
    store[type].push(submission);
    await mkdir(dirname(storePath), { recursive: true });
    const tempPath = `${storePath}.tmp`;
    await writeFile(tempPath, JSON.stringify(store, null, 2), "utf8");
    await rename(tempPath, storePath);
  });
  return queue;
}
