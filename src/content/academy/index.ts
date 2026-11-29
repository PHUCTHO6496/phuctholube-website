import type { Course } from "./types";
import { nenTangBoiTron } from "./nen-tang-boi-tron";
import { nhiemBanVaPhanTichDau } from "./nhiem-ban-va-phan-tich-dau";
import { moBoiTron } from "./mo-boi-tron";
import { baoQuanDauNhot } from "./bao-quan-dau-nhot";
import { kinhDoanhDauNhon } from "./kinh-doanh-dau-nhon";
import { boiTronTheoThietBi } from "./boi-tron-theo-thiet-bi";

export type { Course, Lesson, QuizQuestion } from "./types";

// Planned courses are announced on the academy page before their lessons
// exist: { slug, title, summary, audience, status: "planned", lessons: [] }.
const planned: Course[] = [];

export const COURSES: Course[] = [
  nenTangBoiTron,
  moBoiTron,
  baoQuanDauNhot,
  nhiemBanVaPhanTichDau,
  boiTronTheoThietBi,
  kinhDoanhDauNhon,
  ...planned,
];

export function findCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug) ?? null;
}

/** Whether this visitor may open a course's lessons. */
export function canOpenCourse(course: Course, viewer: { isAdmin: boolean }) {
  return course.lessons.length > 0 && (course.status === "published" || viewer.isAdmin);
}
