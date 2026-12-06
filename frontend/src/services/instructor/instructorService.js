import { API_CONFIG, coreApiClient } from '@/services/api/httpClient';
import { mockInstructorService } from '@/mock/services/mockInstructorService';

export const instructorService = {
  getDashboardOverview() {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.getDashboardOverview() : coreApiClient.get('/v1/instructor/dashboard');
  },
  getMyCourses() {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.getMyCourses() : coreApiClient.get('/v1/instructor/courses');
  },
  getCourseById(courseId) {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.getCourseById(courseId) : coreApiClient.get(`/v1/instructor/courses/${courseId}`);
  },
  getAssessments(courseId) {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.getAssessments(courseId) : coreApiClient.get('/v1/instructor/assessments', { params: { courseId } });
  },
  saveAssessmentBlueprint(blueprint) {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.saveAssessmentBlueprint(blueprint) : coreApiClient.post('/v1/instructor/assessments/blueprint', blueprint);
  },
  getMarksRoster(assessmentId) {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.getMarksRoster(assessmentId) : coreApiClient.get(`/v1/instructor/assessments/${assessmentId}/marks`);
  },
  saveMarksRoster(rows, finalize) {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.saveMarksRoster(rows, finalize) : coreApiClient.post('/v1/instructor/marks', { rows, finalize });
  },
  getGradebook(courseId) {
    return API_CONFIG.USE_MOCK_DATA ? mockInstructorService.getGradebook(courseId) : coreApiClient.get('/v1/instructor/gradebook', { params: { courseId } });
  },
};
