import test from "node:test";
import assert from "node:assert/strict";
import { getCourseContent } from "../src/lib/course-content.ts";
import { COURSE_LIBRARY } from "../src/lib/courses.ts";

test("course content: every course has structured units and rich lessons", () => {
  for (const course of COURSE_LIBRARY) {
    const content = getCourseContent(course.id);
    assert.ok(content, course.id + " missing content");
    assert.ok(content.units.length >= 3, course.id + " too few units");
    assert.ok(content.lessons.length >= 12, course.id + " too few lessons");
    assert.equal(content.lessons.length, content.units.flatMap((u) => u.lessons).length, course.id + " flat/unit mismatch");
    for (const lesson of content.lessons) {
      assert.ok(lesson.objectivesEn && lesson.objectivesEn.length >= 2, lesson.id + " objectives");
      assert.ok(lesson.exampleEn && lesson.exampleZh, lesson.id + " example");
      assert.ok(lesson.expertTipEn && lesson.expertTipZh, lesson.id + " expert tip");
      assert.ok(lesson.quiz && lesson.quiz.optionsEn.length >= 2, lesson.id + " quiz");
    }
  }
});

test("course content: legacy lesson ids stay stable", () => {
  const content = getCourseContent("product-management");
  const ids = content.lessons.map((l) => l.id);
  for (const legacy of ["start", "framework", "practice", "case", "review"]) {
    assert.ok(ids.includes(legacy), legacy + " removed");
  }
});
