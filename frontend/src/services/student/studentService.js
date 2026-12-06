import { API_CONFIG, coreApiClient } from '@/services/api/httpClient';
import { mockStudentService } from '@/mock/services/mockStudentService';

export const studentService = {
  getDashboardOverview() {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.getDashboardOverview() : coreApiClient.get('/v1/student/dashboard');
  },
  getCloAttainment() {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.getCloAttainment() : coreApiClient.get('/v1/student/clo-attainment');
  },
  getPloAttainment() {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.getPloAttainment() : coreApiClient.get('/v1/student/plo-attainment');
  },
  getPredictions() {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.getPredictions() : coreApiClient.get('/v1/student/predictions');
  },
  getRemedialLearning() {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.getRemedialLearning() : coreApiClient.get('/v1/student/remedial');
  },
  toggleRemedialProgress(id) {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.toggleRemedialProgress(id) : coreApiClient.post(`/v1/student/remedial/${id}/progress`);
  },
  getGradesAndHistory() {
    return API_CONFIG.USE_MOCK_DATA ? mockStudentService.getGradesAndHistory() : coreApiClient.get('/v1/student/grades');
  },
};
