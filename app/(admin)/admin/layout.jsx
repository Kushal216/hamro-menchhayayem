import AdminShell from '@/components/Admin/AdminShell';
import validateJWT from '@/lib/middlewares/validateJWT';
import { cookies } from 'next/headers';

export default async function AdminLayout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  const payload = token ? validateJWT(token) : null;
  const userName =
    payload && typeof payload.name === 'string' ? payload.name : 'Administrator';

  return <AdminShell userName={userName}>{children}</AdminShell>;
}
