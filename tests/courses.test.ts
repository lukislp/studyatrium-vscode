import { describe, expect, it } from "vitest";
import { hasNoActiveProgramme, isSelectableCourseId, selectableCourses } from "../src/courses.js";

const courses = [
  { id: 100001, name: "Maths" },
  { id: 100002, name: "Old", archivedAt: "2026-12-01T00:00:00Z" },
  { id: 100003, name: "Null", archivedAt: null },
];

describe("selectableCourses", () => {
  it("hides archived courses and keeps null/absent archivedAt", () => {
    expect(selectableCourses(courses).map((c) => c.id)).toEqual([100001, 100003]);
  });
  it("returns an empty list for an empty list", () => {
    expect(selectableCourses([])).toEqual([]);
  });
});

describe("isSelectableCourseId", () => {
  it("accepts a present, active course", () => {
    expect(isSelectableCourseId(100001, courses)).toBe(true);
  });
  it("rejects an archived course", () => {
    expect(isSelectableCourseId(100002, courses)).toBe(false);
  });
  it("rejects a pre-5.0.0 id that no longer exists", () => {
    expect(isSelectableCourseId(7, courses)).toBe(false);
  });
  it("rejects everything when the list is empty", () => {
    expect(isSelectableCourseId(100001, [])).toBe(false);
  });
});

describe("hasNoActiveProgramme", () => {
  it("is true for an empty list and for only archived courses", () => {
    expect(hasNoActiveProgramme([])).toBe(true);
    expect(hasNoActiveProgramme([courses[1]!])).toBe(true);
  });
  it("is false when a course can be selected", () => {
    expect(hasNoActiveProgramme(courses)).toBe(false);
  });
});
