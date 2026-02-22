import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function requireAuth(): Promise<void> {
  const token = cookies().get('care_platform_admin_token');
  if (!token) {
    redirect('/login');
  }
}
