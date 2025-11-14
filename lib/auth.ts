import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export const getCurrentUser = async () => {
  const session = await getServerSession(authOptions);
  return session?.user || null;
};

export const requireAuth = async () => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Not authenticated');
  }
  return user;
};

export const requireAdmin = async () => {
  const user = await requireAuth();
  if (user.role !== 'ADMIN') {
    throw new Error('Not authorized');
  }
  return user;
};
