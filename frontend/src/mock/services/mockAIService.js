import { SAMPLE_SYLLABUS_EXTRACTION } from '@/mock/data/obeData';
import { ROLES } from '@/constants';

const delay = (ms = 650) => new Promise((res) => setTimeout(res, ms));

export const mockAIService = {
  async parseSyllabus(file) {
    await delay(900);
    return {
      isDemo: true,
      ...SAMPLE_SYLLABUS_EXTRACTION,
      fileName: file?.name || SAMPLE_SYLLABUS_EXTRACTION.fileName,
      fileSize: file?.size ? `${Math.round(file.size / 1024)} KB` : SAMPLE_SYLLABUS_EXTRACTION.fileSize,
    };
  },

  async generateQuestions({ course, topic, clo, bloomLevel, questionType, difficulty, count = 3, maxMarks = 10 }) {
    await delay(800);
    const num = Math.min(Math.max(Number(count) || 2, 1), 6);
    const templates = [
      {
        stem: `Analyze the architectural coupling and scalability trade-offs when decomposing "${topic || 'Enterprise OBE Platform'}" into modular services.`,
        guidance: 'Award full marks for identifying bounded contexts, async messaging resilience, and explicit coupling metrics.',
      },
      {
        stem: `Design a clean-architecture module specification for "${topic || 'CLO Attainment Engine'}" enforcing dependency inversion and testability.`,
        guidance: 'Expect clear separation of domain entities, use-case interactors, and repository interfaces.',
      },
      {
        stem: `Evaluate two competing quality assurance strategies for "${topic || 'Automated Assessment Blueprints'}" with reference to ISO/IEC 25010.`,
        guidance: 'Must compare maintainability, reliability, and defect-detection efficiency with concrete justification.',
      },
      {
        stem: `Apply appropriate verification patterns to validate "${topic || 'Outcome Mapping Integrity'}" under concurrent faculty submissions.`,
        guidance: 'Look for transactional invariants, validation rules, and edge-case coverage.',
      },
    ];

    return {
      isDemo: true,
      generated: Array.from({ length: num }, (_, idx) => {
        const tpl = templates[idx % templates.length];
        return {
          id: `GEN-Q-${Date.now()}-${idx + 1}`,
          question: tpl.stem,
          questionType: questionType || 'Structured Scenario',
          bloomLevel: bloomLevel || 'C4 (Analyze)',
          clo: clo || 'CLO-2',
          course: course || 'CS-601',
          difficulty: difficulty || 'Moderate',
          marks: Math.round(Number(maxMarks) || 10),
          guidance: tpl.guidance,
          approved: false,
        };
      }),
    };
  },

  async generateRubric({ assessment, question, clo, maxMarks = 10 }) {
    await delay(750);
    const total = Number(maxMarks) || 10;
    const c1 = Math.round(total * 0.4);
    const c2 = Math.round(total * 0.35);
    const c3 = Math.max(1, total - c1 - c2);

    return {
      isDemo: true,
      assessment: assessment || 'Midterm Examination',
      question: question || 'Design a fault-tolerant API gateway blueprint',
      clo: clo || 'CLO-3',
      maxMarks: total,
      criteria: [
        {
          name: 'Architectural Accuracy & Pattern Selection',
          weightMarks: c1,
          levels: {
            exemplary: `Optimal pattern choice with zero single-point-of-failure (${c1} pts)`,
            proficient: `Sound structure with minor coupling gaps (${Math.max(1, c1 - 1)} pts)`,
            developing: `Partial architecture missing resilience layer (${Math.ceil(c1 * 0.5)} pts)`,
            unsatisfactory: `Disconnected or incorrect design (0–1 pts)`,
          },
        },
        {
          name: 'CLO & Requirement Traceability',
          weightMarks: c2,
          levels: {
            exemplary: `All non-functional and CLO constraints explicitly justified (${c2} pts)`,
            proficient: `Most constraints addressed (${Math.max(1, c2 - 1)} pts)`,
            developing: `Superficial traceability (${Math.ceil(c2 * 0.5)} pts)`,
            unsatisfactory: `No requirement alignment (0 pts)`,
          },
        },
        {
          name: 'Clarity, Diagramming & Technical Precision',
          weightMarks: c3,
          levels: {
            exemplary: `Crisp component interfaces and notation (${c3} pts)`,
            proficient: `Readable diagrams with minor omissions (${Math.max(1, c3 - 1)} pts)`,
            developing: `Ambiguous interfaces (${Math.ceil(c3 * 0.5)} pts)`,
            unsatisfactory: `Illegible or incomplete (0 pts)`,
          },
        },
      ],
    };
  },

  async askChatbot({ message, role, contextCourse }) {
    await delay(700);
    const q = String(message || '').toLowerCase();

    let answer = '';
    let citations = ['OBE Policy & Accreditation Handbook v2.4'];

    if (role === ROLES.ADMIN) {
      if (q.includes('nceac') || q.includes('sar') || q.includes('criterion')) {
        answer =
 'For **NCEAC SAR Criterion 4 (CQI)**, ensure each CLO falling below your 65% KPI threshold (currently **CS-601 CLO-3 at 64.2%**) has a documented **CQI Action Plan**, BoS meeting minutes, and evidence of corrective intervention in the subsequent offering.\n\n*(Simulated RAG response — connect Python FastAPI LangChain backend for live document retrieval.)*';
        citations = ['NCEAC Accreditation Manual', 'BS-SE SAR Draft 2026'];
      } else {
        answer =
 'Across **UIIT Departments**, average CLO attainment stands at **75.4%** and PLO attainment at **74.2%**. Priority review is recommended for **Criterion 4 evidence artifacts** and **5 at-risk students** flagged in CS-601 & CS-504.\n\n';
        citations = ['Departmental Attainment Summary', 'CQI Tracker 2026'];
      }
    } else if (role === ROLES.INSTRUCTOR) {
      if (q.includes('rubric') || q.includes('bloom') || q.includes('question')) {
        answer =
 'To align **CS-601 CLO-3 (C6 — Create)** with NCEAC standards, structure your assessment prompt with open-ended architectural constraints and allocate **40% marks to structural trade-offs**, **35% to requirement traceability**, and **25% to interface clarity**.\n\nYou can also launch the **AI Rubric Generator** to export a ready-to-grade matrix.';
        citations = ['Bloom Taxonomy Verb Matrix', 'CS-601 Course Folder'];
      } else {
        answer =
 'In **' +
          (contextCourse || 'CS-601') +
 '**, **CLO-3** currently shows the lowest attainment (**64.2%**). Consider adding a 20-minute formative design critique before the Final Exam and reviewing the **At-Risk Students** roster for targeted scaffolding.\n\n';
        citations = ['CS-601 Midterm Analytics'];
      }
    } else {
      if (q.includes('clo-3') || q.includes('design') || q.includes('architecture')) {
        answer =
 'Here is a concise study guide for **CS-601 CLO-3 (Design Software Solutions)**:\n\n1. **Start with Bounded Contexts**: Group entities that change together.\n2. **Apply Dependency Inversion**: Depend on repository interfaces, not concrete database drivers.\n3. **Practice Check**: Try refactoring a monolithic `OrderService` by extracting payment and inventory ports.\n\n';
        citations = ['CS-601 Lecture Notes — Clean Architecture', 'Remedial Path REM-01'];
      } else {
        answer =
 'Based on your **Academic Profile**, your strongest outcome is **PLO-5 (86%)**, while **PLO-4 (62%)** and **CS-601 CLO-3 (63%)** have the highest room for growth before finals. Would you like 2 practice questions on architectural patterns?\n\n';
        citations = ['Student Competency Profile'];
      }
    }

    return {
      isDemo: true,
      id: `MSG-${Date.now()}`,
      content: answer,
      citations,
      timestamp: new Date().toISOString(),
    };
  },
};
