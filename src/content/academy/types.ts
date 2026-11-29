export type QuizQuestion = {
  question: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  explanation: string;
};

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  /**
   * Same markup as product descriptions ("## " heading, "### " sub-heading,
   * "- " bullet, blank line between paragraphs), plus "[[hinh:name]]" on its
   * own line for a figure from src/components/academy/LessonFigure.tsx.
   */
  body: string;
  quiz: QuizQuestion[];
};

export type Course = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  /**
   * published: open to signed-in customers.
   * review: written, waiting for Phúc Thọ's engineer — only admins can open it.
   * planned: announced, no lessons yet.
   */
  status: "published" | "review" | "planned";
  lessons: Lesson[];
};
