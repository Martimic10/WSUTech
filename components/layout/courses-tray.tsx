"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSidebar } from "@/hooks/use-sidebar";
import type { Course } from "@/types";

const TRAY_ORDER = [
  "course_002", // Passport
  "course_001", // ROB-128
  "course_003", // Prevention
  "course_007", // Financial Hub
  "course_004", // Tutoring
  "course_005", // Library
  "course_006", // Career
] as const;

type CoursesTrayProps = {
  courses: Course[];
};

function sortForTray(courses: Course[]) {
  const byId = new Map(courses.map((course) => [course.id, course]));
  const ordered = TRAY_ORDER.map((id) => byId.get(id)).filter(
    (course): course is Course => Boolean(course)
  );
  const orderedIds = new Set<string>(TRAY_ORDER);
  const extras = courses.filter((course) => !orderedIds.has(course.id));
  return [...ordered, ...extras];
}

export function CoursesPanel({ courses }: CoursesTrayProps) {
  const { setCoursesOpen } = useSidebar();
  const items = sortForTray(courses);

  return (
    <div
      className="flex h-full min-h-0 w-full flex-col bg-white"
      id="courses-tray"
      role="dialog"
      aria-modal="true"
      aria-label="Courses"
    >
      <div className="relative flex items-center justify-between px-5 pt-5 pb-4">
        <h2 className="text-xl font-bold tracking-tight text-[#2d3b45]">
          Courses
        </h2>
        <Button
          variant="outline"
          size="icon-sm"
          className="size-8 rounded-md border-[#c7cdd1] bg-white text-[#2d3b45] shadow-none hover:bg-[#f5f5f5]"
          onClick={() => setCoursesOpen(false)}
          aria-label="Close"
        >
          <X className="size-4" />
        </Button>
      </div>

      <div className="mx-5 h-px bg-[#e8eaec]" />

      <div className="px-5 py-3">
        <Link
          href="/courses"
          onClick={() => setCoursesOpen(false)}
          className="text-sm font-medium text-[#0374B5] hover:underline"
        >
          All Courses
        </Link>
      </div>

      <div className="mx-5 h-px bg-[#e8eaec]" />

      <ScrollArea className="flex-1">
        <nav className="flex flex-col gap-4 px-5 py-4">
          {items.map((course) => {
            const showSubtitle = course.subtitle !== course.name;
            return (
              <Link
                key={course.id}
                href={course.href}
                onClick={() => setCoursesOpen(false)}
                className="group block min-w-0"
              >
                <span className="block text-sm font-medium text-[#0374B5] group-hover:underline">
                  {course.name}
                </span>
                {showSubtitle ? (
                  <span className="mt-0.5 block text-xs text-[#6b7780]">
                    {course.subtitle}
                  </span>
                ) : null}
                {course.detail ? (
                  <span className="mt-0.5 block text-xs text-[#6b7780]">
                    Term: {course.detail}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <p className="px-5 pt-2 pb-6 text-sm leading-relaxed text-[#2d3b45]">
          Welcome to your courses! To customize the list of courses, click on
          the &ldquo;All Courses&rdquo; link and star the courses to display.
        </p>
      </ScrollArea>
    </div>
  );
}

/** Desktop docked tray that slides out beside the sidebar. */
export function CoursesTray({ courses }: CoursesTrayProps) {
  const { coursesOpen, setCoursesOpen } = useSidebar();

  return (
    <AnimatePresence>
      {coursesOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close courses menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setCoursesOpen(false)}
          />

          <motion.aside
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="absolute top-0 bottom-0 left-full z-50 flex w-[340px] flex-col border-r border-[#e8eaec] bg-white shadow-[4px_0_24px_rgba(0,0,0,0.08)]"
          >
            <CoursesPanel courses={courses} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
