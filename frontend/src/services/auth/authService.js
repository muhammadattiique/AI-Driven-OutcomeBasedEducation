import { API_CONFIG, coreApiClient } from '@/services/api/httpClient';
import { mockAuthService } from '@/mock/services/mockAuthService';

/**
 * Authentication service.
 * In mock mode it resolves against the local dataset; in live mode it calls the
 * Spring Boot API described in the backend contract.
 */
export const authService = {
  login(credentials) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAuthService.login(credentials);
    return coreApiClient.post('/v1/auth/login', credentials);
  },

  switchRole(role) {
    return mockAuthService.switchRole(role);
  },
};
