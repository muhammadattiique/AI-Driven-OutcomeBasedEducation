import {
  COURSES,
  CLOS,
  PLOS,
  ASSESSMENTS,
  STUDENT_REMEDIAL_PATHS,
  STUDENTS,
} from '@/mock/data/obeData';

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

let remedialItems = [...STUDENT_REMEDIAL_PATHS];

export const mockStudentService = {
  async getDashboardOverview() {
    await delay(280);
    const student = STUDENTS[0];
    return {
      isDemo: true,
      student,
      enrolledCourses: COURSES.slice(0, 3),
      strongestPlo: { code: 'PLO-5', title: 'Modern Tool Usage', score: 86 },
      weakestPlo: { code: 'PLO-4', title: 'Design / Development of Solutions', score: 62 },
      performanceHistory: [
        { term: 'Sem 3', gpa: 3.18, cloAvg: 71 },
        { term: 'Sem 4', gpa: 3.26, cloAvg: 73 },
        { term: 'Sem 5', gpa: 3.31, cloAvg: 75 },
        { term: 'Sem 6', gpa: 3.38, cloAvg: 77 },
        { term: 'Sem 7', gpa: 3.42, cloAvg: 78.4 },
      ],
      upcomingAssessments: ASSESSMENTS.filter((a) => a.status !== 'Graded'),
      cloAttainment: CLOS.slice(0, 4).map((c, i) => ({
        ...c,
        studentScore: [84, 76, 63, 82][i],
      })),
      ploRadar: PLOS.slice(0, 8).map((p, idx) => ({
        plo: p.code,
        title: p.title,
        student: [82, 79, 71, 62, 86, 84, 78, 74][idx],
        target: p.target,
      })),
      recommendations: remedialItems,
    };
  },

  async getCloAttainment() {
    await delay(200);
    return CLOS.map((c, idx) => ({
      ...c,
      studentScore: [84, 76, 63, 82, 85, 79, 71][idx % 7],
      trend: idx === 2 ? '-4.2%' : '+3.5%',
    }));
  },

  async getPloAttainment() {
    await delay(200);
    return PLOS.map((p, idx) => ({
      ...p,
      studentScore: [82, 79, 71, 62, 86, 84, 78, 74, 89, 75][idx],
    }));
  },

  async getPredictions() {
    await delay(300);
    return {
      isDemo: true,
      riskLevel: 'Low-to-Moderate Watch',
      confidence: 87,
      predictedFinalGpa: 3.46,
      weakClos: ['CS-601 CLO-3 (63% vs 65% target)'],
      weakPlos: ['PLO-4 (Design/Development — 62%)'],
      factors: [
        { factor: 'Assignment 1 Design Rubric', impact: 'Negative (-6%)', detail: 'Aggregate boundaries needed deeper decoupling.' },
        { factor: 'Quiz 1 & Lab Consistency', impact: 'Positive (+11%)', detail: 'Above cohort median on C2/C4 fundamentals.' },
        { factor: 'Remedial Module Engagement', impact: 'Positive (+5%)', detail: '3 of 5 architecture studio exercises completed.' },
      ],
      trendSeries: [
        { week: 'W2', score: 78, predicted: 77 },
        { week: 'W4', score: 75, predicted: 74 },
        { week: 'W6', score: 71, predicted: 72 },
        { week: 'W8 (Midterm)', score: 76, predicted: 76 },
        { week: 'W12 (Projected)', score: null, predicted: 81 },
      ],
    };
  },

  async getRemedialLearning() {
    await delay(200);
    return [...remedialItems];
  },

  async toggleRemedialProgress(id) {
    await delay(200);
    remedialItems = remedialItems.map((item) => {
      if (item.id !== id) return item;
      const nextCompleted = Math.min(item.totalModules, item.completedModules + 1);
      const nextProgress = Math.round((nextCompleted / item.totalModules) * 100);
      return {
        ...item,
        completedModules: nextCompleted,
        progress: nextProgress,
        status: nextProgress === 100 ? 'Completed' : 'In Progress',
      };
    });
    return [...remedialItems];
  },

  async getGradesAndHistory() {
    await delay(200);
    return {
      grades: [
        { course: 'CS-601', title: 'Advanced Software Engineering', quiz: '12/15', assignment: '16/20', midterm: '23/30', currentPct: 78.4, projectedGrade: 'B+' },
        { course: 'SE-502', title: 'Software Quality Assurance', quiz: '14/15', assignment: '17/20', midterm: '26/30', currentPct: 86.2, projectedGrade: 'A' },
        { course: 'CS-403', title: 'Machine Learning & NLP', quiz: '11/15', assignment: '14/20', midterm: '21/30', currentPct: 71.0, projectedGrade: 'B' },
      ],
      history: [
        { date: '2026-12-02', activity: 'Completed AI Tutor practice session on Hexagonal Architecture', course: 'CS-601', duration: '28 mins' },
        { date: '2026-11-29', activity: 'Finished Confusion Matrix Remedial Module 4/4', course: 'CS-403', duration: '35 mins' },
        { date: '2026-11-20', activity: 'Submitted Midterm Examination', course: 'CS-601', duration: '90 mins' },
      ],
    };
  },
};
