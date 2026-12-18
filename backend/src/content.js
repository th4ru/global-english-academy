import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const contentDir = fileURLToPath(new URL("./data/content", import.meta.url));

async function readJson(relativePath) {
  const raw = await readFile(join(contentDir, relativePath), "utf8");
  return JSON.parse(raw);
}

async function loadContent() {
  const programmeFiles = (await readdir(join(contentDir, "programmes")))
    .filter((file) => file.endsWith(".json"))
    .sort();

  const [site, home, about, teachers, timetable, fees, resources, achievements, contact] =
    await Promise.all([
      readJson("site.json"),
      readJson("home.json"),
      readJson("about.json"),
      readJson("teachers.json"),
      readJson("timetable.json"),
      readJson("fees.json"),
      readJson("resources.json"),
      readJson("achievements.json"),
      readJson("contact.json"),
    ]);

  const programmes = await Promise.all(
    programmeFiles.map((file) => readJson(join("programmes", file))),
  );

  return {
    site,
    home,
    about,
    teachers,
    timetable,
    fees,
    resources,
    achievements,
    contact,
    programmes,
  };
}

export const content = await loadContent();
