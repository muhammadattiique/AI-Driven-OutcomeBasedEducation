import { INITIAL_NOTIFICATIONS } from '@/mock/data/authData';

const delay = (ms = 180) => new Promise((res) => setTimeout(res, ms));

let notifications = [...INITIAL_NOTIFICATIONS];

export const mockNotificationService = {
  async getNotifications(role) {
    await delay(150);
    return notifications.filter((n) => !role || n.roles.includes(role));
  },
  async markAsRead(id) {
    await delay(100);
    notifications = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    return [...notifications];
  },
  async markAllAsRead(role) {
    await delay(120);
    notifications = notifications.map((n) =>
      !role || n.roles.includes(role) ? { ...n, read: true } : n
    );
    return [...notifications];
  },
};
