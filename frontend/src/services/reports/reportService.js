import { API_CONFIG, coreApiClient } from '@/services/api/httpClient';
import { mockReportService } from '@/mock/services/mockReportService';

export const reportService = {
  getSarReports() {
    return API_CONFIG.USE_MOCK_DATA ? mockReportService.getSarReports() : coreApiClient.get('/v1/reports/sar');
  },
  generateSarPreview(programCode) {
    return API_CONFIG.USE_MOCK_DATA ? mockReportService.generateSarPreview(programCode) : coreApiClient.post('/v1/reports/sar/preview', { programCode });
  },
};
