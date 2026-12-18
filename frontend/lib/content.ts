import site from "@/content/site.json";
import home from "@/content/home.json";
import about from "@/content/about.json";
import teachers from "@/content/teachers.json";
import timetable from "@/content/timetable.json";
import fees from "@/content/fees.json";
import resources from "@/content/resources.json";
import achievements from "@/content/achievements.json";
import contact from "@/content/contact.json";

import earlyEnglish from "@/content/programmes/01-early-english.json";
import primaryEnglish from "@/content/programmes/02-primary-english.json";
import lowerSecondary from "@/content/programmes/03-lower-secondary.json";
import secondaryExam from "@/content/programmes/04-secondary-exam.json";
import adultEnglish from "@/content/programmes/05-adult-english.json";

export const programmes = [
  earlyEnglish,
  primaryEnglish,
  lowerSecondary,
  secondaryExam,
  adultEnglish,
];

export type Programme = (typeof programmes)[number];
export type Teacher = (typeof teachers)[number];
export type TimetableEntry = (typeof timetable.entries)[number];
export type ResourceGuide = (typeof resources.guides)[number];
export type Testimonial = (typeof home.testimonials)[number];

export { site, home, about, teachers, timetable, fees, resources, achievements, contact };

export const content = {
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

export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((programme) => programme.slug === slug);
}

export function formatFee(amount: number): string {
  return `${fees.currencySymbol}${amount.toLocaleString("en-GB")}`;
}

export function programmeBySlug(slug: string) {
  return programmes.find((programme) => programme.slug === slug);
}
