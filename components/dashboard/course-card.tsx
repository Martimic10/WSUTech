"use client";

import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { Course } from "@/types";

type CourseCardProps = {
  course: Course;
  index?: number;
};

function CourseBanner({ course }: { course: Course }) {
  const isDarkThumb = course.thumbnail.includes("wsutech-thumbnail");
  const isFullBleed = course.thumbnail.includes("passport");

  return (
    <div
      className={cn(
        "relative h-[188px] overflow-hidden",
        isDarkThumb ? "bg-black" : "bg-white"
      )}
    >
      <Image
        src={course.thumbnail}
        alt={course.name}
        fill
        sizes="262px"
        className={cn(
          isFullBleed
            ? "object-cover object-center"
            : isDarkThumb
              ? "object-contain object-center p-6"
              : "object-contain object-center p-2.5"
        )}
      />
      <span
        className="absolute top-2.5 right-2.5 size-8 rounded-full"
        style={{ backgroundColor: course.color }}
        aria-hidden
      />
    </div>
  );
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const showAnnouncements = course.announcements !== null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex w-full flex-col overflow-hidden rounded-[4px] border border-[#c7cdd1] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)] sm:w-[262px] sm:shrink-0"
    >
      <Link href={course.href} className="flex min-h-0 flex-1 flex-col">
        <CourseBanner course={course} />
        <div
          className={cn(
            "flex flex-1 flex-col px-3 pt-2.5",
            showAnnouncements ? "pb-2" : "pb-3.5"
          )}
        >
          <h3
            className="truncate text-sm font-bold leading-snug group-hover:underline"
            style={{ color: course.color }}
            title={course.name}
          >
            {course.name}
          </h3>
          <p
            className={cn(
              "mt-0.5 truncate text-sm leading-snug text-[#2d3b45]",
              course.detail ? "font-semibold" : "font-normal text-[#6b7780]"
            )}
            title={course.subtitle}
          >
            {course.subtitle}
          </p>
          {course.detail ? (
            <p className="mt-0.5 truncate text-xs leading-snug text-[#6b7780]">
              {course.detail}
            </p>
          ) : null}
        </div>
      </Link>

      {showAnnouncements && (
        <div className="mt-auto flex items-center border-t border-[#e8eaec] px-2 py-1">
          <button
            type="button"
            className="relative rounded p-1.5 text-[#6b7780] transition-colors hover:bg-[#f2f2f2] hover:text-[#2d3b45]"
            aria-label={`${course.name} announcements`}
          >
            <Megaphone className="size-4" strokeWidth={1.75} />
            {(course.announcements ?? 0) > 0 && (
              <span className="absolute top-0 right-0 flex h-[15px] min-w-[15px] translate-x-0.5 -translate-y-0.5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold leading-none text-white">
                {course.announcements}
              </span>
            )}
          </button>
        </div>
      )}
    </motion.article>
  );
}
