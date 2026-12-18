// Which courses the extension may offer or keep using.
//
// Server 5.0.0 turned the former built-in programme into a per-user copy: the old course ids 1-62
// were rewritten to ids above 100000, and a user without an active programme gets an empty list
// from GET /api/courses. Archived courses (archivedAt set) stay readable but refuse new sessions,
// notes and goals. Everything the extension remembers - a workspace's course, a running timer's
// course - can therefore point at a course that no longer exists or can no longer be used, so it
// is checked against the current list before it is trusted.

/** The subset of a course these rules look at. */
export interface CourseLike {
  id: number;
  archivedAt?: string | null;
}

/** Courses that accept new sessions: archived ones are refused by the server, so hide them. */
export function selectableCourses<T extends CourseLike>(courses: readonly T[]): T[] {
  return courses.filter((c) => c.archivedAt === undefined || c.archivedAt === null);
}

/** Whether a remembered id still names a course new time can be booked against. */
export function isSelectableCourseId(id: number, courses: readonly CourseLike[]): boolean {
  return selectableCourses(courses).some((c) => c.id === id);
}

/** True when the user has no course to pick at all, i.e. no active study programme. */
export function hasNoActiveProgramme(courses: readonly CourseLike[]): boolean {
  return selectableCourses(courses).length === 0;
}

export const NO_ACTIVE_PROGRAMME_MESSAGE =
  "StudyAtrium: no active study programme. Set one up in StudyAtrium first, then try again.";
