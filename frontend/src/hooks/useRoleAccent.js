import { useAuth } from '@/context/AuthContext';
import { getRoleAccent } from '@/constants';

export function useRoleAccent() {
  const { user } = useAuth();
  return getRoleAccent(user?.role);
}
