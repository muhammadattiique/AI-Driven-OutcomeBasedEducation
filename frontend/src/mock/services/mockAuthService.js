import { DEMO_USERS } from '@/mock/data/authData';
import { ROLES } from '@/constants';

const delay = (ms = 350) => new Promise((res) => setTimeout(res, ms));

export const mockAuthService = {
  async login({ email, password, role }) {
    await delay(450);
    if (!email || !password) {
      throw new Error('Email and password are required.');
    }
    const resolvedRole =
      role ||
      (email.includes('hod') || email.includes('admin')
        ? ROLES.ADMIN
        : email.includes('student') || email.includes('arid')
        ? ROLES.STUDENT
        : ROLES.INSTRUCTOR);

    const user = {
      ...DEMO_USERS[resolvedRole],
      email,
    };

    return {
      token: `obe-session-${resolvedRole.toLowerCase()}`,
      user,
    };
  },

  async switchRole(role) {
    await delay(150);
    const user = DEMO_USERS[role] || DEMO_USERS[ROLES.ADMIN];
    return {
      token: `obe-session-${role.toLowerCase()}`,
      user,
    };
  },
};
