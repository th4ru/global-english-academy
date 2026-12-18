import {
  about,
  achievements,
  contact,
  fees,
  home,
  programmes,
  resources,
  site,
  teachers,
  timetable,
  type Programme,
} from "@/lib/content";

const API_URL = process.env.API_URL || "http://localhost:4000";
const IS_BUILD = process.env.NEXT_PHASE === "phase-production-build";

async function fetchApi<T>(path: string, fallback: T): Promise<T> {
  // During prerendering the API may not be running; use the bundled content.
  if (IS_BUILD) return fallback;
  try {
    const response = await fetch(`${API_URL}/api${path}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function getSite() {
  return fetchApi("/site", site);
}

export function getHome() {
  return fetchApi("/home", home);
}

export function getAbout() {
  return fetchApi("/about", about);
}

export function getProgrammes() {
  return fetchApi<Programme[]>("/courses", programmes);
}

export function getProgramme(slug: string) {
  const fallback = programmes.find((programme) => programme.slug === slug);
  if (!fallback) return Promise.resolve(undefined);
  return fetchApi<Programme>(`/courses/${slug}`, fallback);
}

export function getTeachers() {
  return fetchApi("/teachers", teachers);
}

export function getTimetable() {
  return fetchApi("/timetable", timetable);
}

export function getFees() {
  return fetchApi("/fees", fees);
}

export function getResources() {
  return fetchApi("/resources", resources);
}

export function getAchievements() {
  return fetchApi("/achievements", achievements);
}

export function getContact() {
  return fetchApi("/contact", contact);
}
