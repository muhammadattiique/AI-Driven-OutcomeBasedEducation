import { SAR_REPORTS } from '@/mock/data/obeData';

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

export const mockReportService = {
  async getSarReports() {
    await delay(200);
    return [...SAR_REPORTS];
  },
  async generateSarPreview(programCode = 'BS-SE') {
    await delay(450);
    return {
      isDemo: true,
      id: `SAR-PREVIEW-${Date.now()}`,
      programCode,
      generatedAt: new Date().toISOString(),
      summary: `NCEAC SAR preview compiled for ${programCode} from the current attainment snapshot.`,
    };
  },
};
