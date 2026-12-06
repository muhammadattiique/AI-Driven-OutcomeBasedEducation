import { API_CONFIG, coreApiClient } from '@/services/api/httpClient';
import { mockAdminService } from '@/mock/services/mockAdminService';

export const adminService = {
  getDashboardOverview() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getDashboardOverview() : coreApiClient.get('/v1/admin/dashboard');
  },
  getDepartments() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getDepartments() : coreApiClient.get('/v1/admin/departments');
  },
  saveDepartment(dept) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.saveDepartment(dept);
    return dept.id ? coreApiClient.put(`/v1/admin/departments/${dept.id}`, dept) : coreApiClient.post('/v1/admin/departments', dept);
  },
  deleteDepartment(id) {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.deleteDepartment(id) : coreApiClient.delete(`/v1/admin/departments/${id}`);
  },
  getPrograms() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getPrograms() : coreApiClient.get('/v1/admin/programs');
  },
  saveProgram(program) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.saveProgram(program);
    return program.id ? coreApiClient.put(`/v1/admin/programs/${program.id}`, program) : coreApiClient.post('/v1/admin/programs', program);
  },
  getCourses() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getCourses() : coreApiClient.get('/v1/admin/courses');
  },
  saveCourse(course) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.saveCourse(course);
    return course.id ? coreApiClient.put(`/v1/admin/courses/${course.id}`, course) : coreApiClient.post('/v1/admin/courses', course);
  },
  getClos() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getClos() : coreApiClient.get('/v1/admin/clos');
  },
  saveClo(clo) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.saveClo(clo);
    return clo.id ? coreApiClient.put(`/v1/admin/clos/${clo.id}`, clo) : coreApiClient.post('/v1/admin/clos', clo);
  },
  deleteClo(id) {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.deleteClo(id) : coreApiClient.delete(`/v1/admin/clos/${id}`);
  },
  getPlos() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getPlos() : coreApiClient.get('/v1/admin/plos');
  },
  savePlo(plo) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.savePlo(plo);
    return plo.id ? coreApiClient.put(`/v1/admin/plos/${plo.id}`, plo) : coreApiClient.post('/v1/admin/plos', plo);
  },
  getMappings() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getMappings() : coreApiClient.get('/v1/admin/mappings');
  },
  updateMapping(mapping) {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.updateMapping(mapping) : coreApiClient.put('/v1/admin/mappings', mapping);
  },
  getFaculty() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getFaculty() : coreApiClient.get('/v1/admin/faculty');
  },
  getStudents() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getStudents() : coreApiClient.get('/v1/admin/students');
  },
  getSemesters() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getSemesters() : coreApiClient.get('/v1/admin/semesters');
  },
  saveSemester(sem) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.saveSemester(sem);
    return sem.id ? coreApiClient.put(`/v1/admin/semesters/${sem.id}`, sem) : coreApiClient.post('/v1/admin/semesters', sem);
  },
  getAccreditationOverview() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getAccreditationOverview() : coreApiClient.get('/v1/admin/accreditation');
  },
  getCqiItems() {
    return API_CONFIG.USE_MOCK_DATA ? mockAdminService.getCqiItems() : coreApiClient.get('/v1/admin/cqi');
  },
  saveCqiItem(item) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAdminService.saveCqiItem(item);
    return item.id ? coreApiClient.put(`/v1/admin/cqi/${item.id}`, item) : coreApiClient.post('/v1/admin/cqi', item);
  },
};
