import type { Course } from "./types";
import { nenTangBoiTron } from "./nen-tang-boi-tron";
import { nhiemBanVaPhanTichDau } from "./nhiem-ban-va-phan-tich-dau";
import { moBoiTron } from "./mo-boi-tron";

export type { Course, Lesson, QuizQuestion } from "./types";

// Planned courses: announced on the academy page, lessons to be written and
// reviewed one course at a time.
const planned: Course[] = [
  {
    slug: "bao-quan-dau-nhot",
    title: "Bảo quản và quản lý dầu nhớt tại xưởng",
    summary: "Nhận hàng, xếp phuy, kho dầu, dán nhãn, cấp phát và chống nhiễm bẩn từ kho đến máy.",
    audience: "Nhân viên kho, kỹ thuật viên",
    status: "planned",
    lessons: [],
  },
  {
    slug: "boi-tron-theo-thiet-bi",
    title: "Bôi trơn theo thiết bị",
    summary: "Hệ thủy lực, hộp số công nghiệp, máy nén khí và động cơ diesel: chọn dầu, theo dõi và các lỗi thường gặp.",
    audience: "Kỹ sư bảo trì, kỹ thuật viên",
    status: "planned",
    lessons: [],
  },
];

export const COURSES: Course[] = [nenTangBoiTron, moBoiTron, nhiemBanVaPhanTichDau, ...planned];

export function findCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug) ?? null;
}

/** Whether this visitor may open a course's lessons. */
export function canOpenCourse(course: Course, viewer: { isAdmin: boolean }) {
  return course.lessons.length > 0 && (course.status === "published" || viewer.isAdmin);
}
