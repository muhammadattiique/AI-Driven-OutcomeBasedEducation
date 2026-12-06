import {
  COURSES,
  CLOS,
  ASSESSMENTS,
  INITIAL_MARKS_ROSTER,
  GRADEBOOK_ROWS,
  STUDENTS,
} from '@/mock/data/obeData';

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

let instructorAssessments = [...ASSESSMENTS];
let marksRoster = INITIAL_MARKS_ROSTER.map((r) => ({ ...r, scores: { ...r.scores } }));

export const mockInstructorService = {
  async getDashboardOverview() {
    await delay(280);
    const myCourses = COURSES.filter((c) => c.instructorId === 'FAC-1189');
    return {
      isDemo: true,
      kpis: {
        assignedCourses: myCourses.length,
        enrolledStudents: myCourses.reduce((a, b) => a + b.enrolledCount, 0),
        activeAssessments: instructorAssessments.length,
        pendingMarks: marksRoster.filter((m) => !m.saved).length + 4,
        avgAttainment: 77.8,
        weakClos: 1,
        atRiskStudents: STUDENTS.filter((s) => s.riskLevel !== 'Low Risk').length,
      },
      courses: myCourses,
      cloSummary: CLOS.filter((c) => c.courseCode === 'CS-601').map((c) => ({
        code: c.code,
        attainment: c.attainment,
        target: c.target,
        bloom: c.bloomLevel,
      })),
      recentActivities: [
        { id: 1, text: 'Midterm Examination marks draft updated for CS-601', time: '45 mins ago' },
        { id: 2, text: 'NLP Syllabus extraction completed for CS-601 (4 CLOs)', time: '3 hours ago' },
        { id: 3, text: 'AI Rubric drafted for Final Exam Q2 (CLO-3)', time: 'Yesterday' },
      ],
    };
  },

  async getMyCourses() {
    await delay(200);
    return COURSES.filter((c) => c.instructorId === 'FAC-1189');
  },

  async getCourseById(courseId) {
    await delay(200);
    const course = COURSES.find((c) => c.id === courseId || c.code === courseId) || COURSES[0];
    const clos = CLOS.filter((c) => c.courseId === course.id);
    const assessments = instructorAssessments.filter((a) => a.courseId === course.id);
    return { course, clos, assessments, students: STUDENTS.slice(0, 6) };
  },

  async getAssessments(courseId) {
    await delay(200);
    if (!courseId) return [...instructorAssessments];
    return instructorAssessments.filter((a) => a.courseId === courseId);
  },

  async saveAssessmentBlueprint(blueprint) {
    await delay(300);
    const created = {
      ...blueprint,
      id: blueprint.id || `ASM-${Date.now().toString().slice(-3)}`,
      status: blueprint.status || 'Draft Saved',
    };
    const idx = instructorAssessments.findIndex((a) => a.id === created.id);
    if (idx >= 0) {
      instructorAssessments[idx] = created;
    } else {
      instructorAssessments = [created, ...instructorAssessments];
    }
    return created;
  },

  async getMarksRoster() {
    await delay(200);
    return marksRoster.map((r) => ({ ...r, scores: { ...r.scores } }));
  },

  async saveMarksRoster(updatedRows, finalize = false) {
    await delay(350);
    marksRoster = updatedRows.map((r) => ({ ...r, saved: true }));
    return {
      isDemo: true,
      finalized: finalize,
      savedCount: marksRoster.length,
    };
  },

  async getGradebook() {
    await delay(200);
    return [...GRADEBOOK_ROWS];
  },
};
