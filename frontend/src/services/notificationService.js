import { API_CONFIG, coreApiClient } from '@/services/api/httpClient';
import { mockNotificationService } from '@/mock/services/mockNotificationService';

export const notificationService = {
  getNotifications(role) {
    return API_CONFIG.USE_MOCK_DATA ? mockNotificationService.getNotifications(role) : coreApiClient.get('/v1/notifications', { params: { role } });
  },
  markAsRead(id) {
    return API_CONFIG.USE_MOCK_DATA ? mockNotificationService.markAsRead(id) : coreApiClient.patch(`/v1/notifications/${id}/read`);
  },
  markAllAsRead(role) {
    return API_CONFIG.USE_MOCK_DATA ? mockNotificationService.markAllAsRead(role) : coreApiClient.post('/v1/notifications/read-all', { role });
  },
};
