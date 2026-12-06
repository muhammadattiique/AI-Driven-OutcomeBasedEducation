import {
  DEPARTMENTS,
  PROGRAMS,
  COURSES,
  CLOS,
  PLOS,
  CLO_PLO_MAPPINGS,
  FACULTY,
  STUDENTS,
  SEMESTERS,
  NCEAC_CRITERIA,
  CQI_ITEMS,
  SEMESTER_TREND_DATA,
} from '@/mock/data/obeData';

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

let db = {
  departments: [...DEPARTMENTS],
  programs: [...PROGRAMS],
  courses: [...COURSES],
  clos: [...CLOS],
  plos: [...PLOS],
  mappings: [...CLO_PLO_MAPPINGS],
  faculty: [...FACULTY],
  students: [...STUDENTS],
  semesters: [...SEMESTERS],
  cqi: [...CQI_ITEMS],
};

export const mockAdminService = {
  async getDashboardOverview() {
    await delay(300);
    const highRiskCount = db.students.filter((s) => s.riskLevel === 'High Risk').length;
    const modRiskCount = db.students.filter((s) => s.riskLevel === 'Moderate Risk').length;
    const lowRiskCount = db.students.filter((s) => s.riskLevel === 'Low Risk').length;
    return {
      isDemo: true,
      kpis: {
        totalPrograms: db.programs.length,
        totalCourses: db.courses.length,
        totalStudents: 2185,
        totalFaculty: 65,
        avgCloAttainment: 75.4,
        overallPloAttainment: 74.2,
        atRiskStudents: highRiskCount + modRiskCount,
        accreditationProgress: 84,
      },
      departmentComparison: db.departments.map((d) => ({
        name: d.code,
        clo: d.avgCloAttainment,
        plo: d.avgPloAttainment,
      })),
      ploAttainment: db.plos.slice(0, 8).map((p) => ({
        code: p.code,
        attainment: p.attainment,
        target: p.target,
      })),
      riskDistribution: [
        { name: 'Low Risk', value: lowRiskCount, color: '#10B981' },
        { name: 'Moderate Risk', value: modRiskCount, color: '#F59E0B' },
        { name: 'High Risk', value: highRiskCount, color: '#EF4444' },
      ],
      semesterTrends: SEMESTER_TREND_DATA,
      recentActivity: [
        { id: 'ACT-1', actor: 'Dr. Ayesha Siddiqa', action: 'Saved Midterm marks draft for CS-601 (38 records)', timestamp: '2026-12-03 08:40' },
        { id: 'ACT-2', actor: 'Dr. Tariq Mahmood', action: 'Generated NCEAC SAR Preview for BS-SE', timestamp: '2026-12-02 15:12' },
        { id: 'ACT-3', actor: 'Dr. Usman Akram', action: 'Approved NLP extension for CS-601', timestamp: '2026-12-01 11:05' },
      ],
      pendingTasks: [
        { id: 'TSK-1', title: 'Approve BS-SE CQI Action Plan for CS-601 CLO-3', due: 'Dec 08, 2026', priority: 'High' },
        { id: 'TSK-2', title: 'Review missing BoS signed minutes for Criterion 4', due: 'Dec 11, 2026', priority: 'Medium' },
        { id: 'TSK-3', title: 'Verify Fall 2026 Midterm CLO Blueprint compliance', due: 'Dec 14, 2026', priority: 'Low' },
      ],
    };
  },

  async getDepartments() {
    await delay(200);
    return [...db.departments];
  },
  async saveDepartment(dept) {
    await delay(250);
    if (dept.id) {
      db.departments = db.departments.map((d) => (d.id === dept.id ? { ...d, ...dept } : d));
      return dept;
    }
    const created = { ...dept, id: `DEPT-0${db.departments.length + 1}`, programsCount: 1, facultyCount: 8, studentsCount: 180, avgCloAttainment: 74.0, avgPloAttainment: 72.5, status: 'Active' };
    db.departments = [created, ...db.departments];
    return created;
  },
  async deleteDepartment(id) {
    await delay(200);
    db.departments = db.departments.filter((d) => d.id !== id);
    return { deleted: true };
  },

  async getPrograms() {
    await delay(200);
    return [...db.programs];
  },
  async saveProgram(program) {
    await delay(250);
    if (program.id) {
      db.programs = db.programs.map((p) => (p.id === program.id ? { ...p, ...program } : p));
      return program;
    }
    const created = { ...program, id: `PRG-0${db.programs.length + 1}`, ploCount: 12, courseCount: 40, enrolledStudents: 120, avgPloAttainment: 75.0 };
    db.programs = [created, ...db.programs];
    return created;
  },

  async getCourses() {
    await delay(200);
    return [...db.courses];
  },
  async saveCourse(course) {
    await delay(250);
    if (course.id) {
      db.courses = db.courses.map((c) => (c.id === course.id ? { ...c, ...course } : c));
      return course;
    }
    const created = { ...course, id: `CRS-${Date.now().toString().slice(-3)}`, enrolledCount: 40, cloAttainment: 75.0, progress: 50, status: 'Active' };
    db.courses = [created, ...db.courses];
    return created;
  },

  async getClos() {
    await delay(200);
    return [...db.clos];
  },
  async saveClo(clo) {
    await delay(200);
    if (clo.id) {
      db.clos = db.clos.map((c) => (c.id === clo.id ? { ...c, ...clo } : c));
      return clo;
    }
    const created = { ...clo, id: `CLO-${Date.now().toString().slice(-4)}`, target: 65, attainment: 72.0, assessmentsCount: 1 };
    db.clos = [created, ...db.clos];
    return created;
  },
  async deleteClo(id) {
    await delay(200);
    db.clos = db.clos.filter((c) => c.id !== id);
    return { deleted: true };
  },

  async getPlos() {
    await delay(200);
    return [...db.plos];
  },
  async savePlo(plo) {
    await delay(200);
    if (plo.id) {
      db.plos = db.plos.map((p) => (p.id === plo.id ? { ...p, ...plo } : p));
      return plo;
    }
    const created = { ...plo, id: `PLO-${db.plos.length + 1}`, attainment: 70.0, coursesMapped: 4 };
    db.plos = [...db.plos, created];
    return created;
  },

  async getMappings() {
    await delay(200);
    return [...db.mappings];
  },
  async updateMapping(mapping) {
    await delay(150);
    const idx = db.mappings.findIndex((m) => m.cloId === mapping.cloId && m.ploCode === mapping.ploCode);
    if (mapping.weight === 0) {
      db.mappings = db.mappings.filter((m) => !(m.cloId === mapping.cloId && m.ploCode === mapping.ploCode));
      return null;
    }
    const level = mapping.weight === 3 ? 'High (3)' : mapping.weight === 2 ? 'Moderate (2)' : 'Low (1)';
    const next = { ...mapping, level };
    if (idx >= 0) {
      db.mappings[idx] = next;
    } else {
      db.mappings.push(next);
    }
    return next;
  },

  async getFaculty() {
    await delay(200);
    return [...db.faculty];
  },
  async getStudents() {
    await delay(200);
    return [...db.students];
  },
  async getSemesters() {
    await delay(200);
    return [...db.semesters];
  },
  async saveSemester(sem) {
    await delay(200);
    if (sem.id) {
      db.semesters = db.semesters.map((s) => (s.id === sem.id ? { ...s, ...sem } : s));
      return sem;
    }
    const created = { ...sem, id: `SEM-${Date.now().toString().slice(-4)}`, coursesRunning: 0, attainmentAvg: 0 };
    db.semesters = [created, ...db.semesters];
    return created;
  },

  async getAccreditationOverview() {
    await delay(250);
    return {
      criteria: [...NCEAC_CRITERIA],
      evidenceCount: NCEAC_CRITERIA.reduce((total, criterion) => total + criterion.evidenceCount, 0),
      cqiCount: db.cqi.length,
    };
  },

  async getCqiItems() {
    await delay(200);
    return [...db.cqi];
  },
  async saveCqiItem(item) {
    await delay(250);
    if (item.id) {
      db.cqi = db.cqi.map((c) => (c.id === item.id ? { ...c, ...item } : c));
      return item;
    }
    const created = { ...item, id: `CQI-0${db.cqi.length + 1}` };
    db.cqi = [created, ...db.cqi];
    return created;
  },
};
