import { PROGRAMS, NCEAC_CRITERIA, CQI_ITEMS, CLOS, PLOS, SAR_REPORTS } from '@/mock/data/obeData';

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

const SAR_CYCLE = '2026-2027';
const PROGRAM_READINESS = { 'BS-SE': 84, 'BS-CS': 76, 'BS-DS': 62, 'MS-SE': 91 };

function buildSnapshot(programCode = 'BS-SE') {
  const program = PROGRAMS.find((p) => p.code === programCode) || PROGRAMS[0];
  const criteria = NCEAC_CRITERIA.map((c) => ({ ...c }));
  const evidenceTotal = criteria.reduce((sum, c) => sum + c.evidenceCount, 0);
  const missingTotal = criteria.reduce((sum, c) => sum + c.missingCount, 0);
  const clo = CLOS.find((c) => c.id === 'CLO-601-3') || CLOS[0];
  const cqi = CQI_ITEMS.find((c) => c.id === 'CQI-01') || CQI_ITEMS[0];

  return {
    isDemo: true,
    id: `SAR-PREVIEW-${Date.now()}`,
    programCode: program.code,
    programName: program.name,
    department: program.departmentName,
    degreeLevel: program.degreeLevel,
    accreditationStatus: program.accreditationStatus,
    cycle: SAR_CYCLE,
    generatedAt: new Date().toISOString(),
    readiness: PROGRAM_READINESS[program.code] ?? 84,
    criteria,
    criteriaReady: criteria.filter((c) => c.status === 'Ready').length,
    criteriaTotal: criteria.length,
    evidenceTotal,
    missingTotal,
    attainment: { semester: 'Fall 2026', cloAvg: 76.4, ploAvg: 75.1, target: 65 },
    cqiCase: {
      criterion: cqi.criterion,
      courseCode: clo.courseCode,
      cloCode: clo.code,
      title: 'Design Software Solutions',
      description: clo.description,
      attainment: clo.attainment,
      target: clo.target,
      gap: Number((clo.attainment - clo.target).toFixed(1)),
      mappedPlos: clo.mappedPlos,
      objective: cqi.objective,
      owner: cqi.owner,
      targetDate: cqi.targetDate,
      progress: cqi.progress,
      actionPlan: cqi.actionPlan,
    },
    plos: PLOS.map((p) => ({
      code: p.code,
      title: p.title,
      attainment: p.attainment,
      target: p.target,
      watch: p.attainment < 70,
    })),
    annexures: [
      { code: 'Annexure A', title: 'Course files, CLO sheets & assessment evidence', items: 76, status: 'Attached' },
      { code: 'Annexure B', title: 'Faculty CVs & workload statements', items: 19, status: 'Attached' },
      { code: 'Annexure C', title: 'Lab & infrastructure inventory', items: 16, status: 'Attached' },
      { code: 'Annexure D', title: 'CQI minutes & remedial action plans', items: 11, status: 'Partial' },
      { code: 'Annexure E', title: 'Signed SAR approval sheet', items: 0, status: 'Pending' },
    ],
    summary: `NCEAC SAR preview compiled for ${program.code} from the current attainment snapshot.`,
  };
}

export const mockReportService = {
  async getSarReports() {
    await delay(200);
    return [...SAR_REPORTS];
  },
  async getSarPrograms() {
    await delay(80);
    return PROGRAMS.filter((p) => p.accreditationBody.includes('NCEAC')).map((p) => ({
      code: p.code,
      name: p.name,
      degreeLevel: p.degreeLevel,
    }));
  },
  async generateSarPreview(programCode = 'BS-SE') {
    await delay(450);
    return buildSnapshot(programCode);
  },
};
