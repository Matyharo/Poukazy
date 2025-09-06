import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function AdminPage() {
  const isLoggedIn = cookies().get('auth')?.value === '1';
  if (!isLoggedIn) {
    redirect('/login');
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p>Welcome to the admin section.</p>
    </div>
  );
}
