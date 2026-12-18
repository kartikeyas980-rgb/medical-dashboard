import Head from 'next/head';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Dashboard.module.css';

export default function UserDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading' || !session) {
    return null;
  }

  return (
    <>
      <Head>
        <title>My Profile - MediDash</title>
      </Head>
      <DashboardLayout>
        <div className={styles.dashboardTitle}>My Profile</div>
        <Card>
          <h2>User Information</h2>
          <p><strong>Name:</strong> {session.user?.name}</p>
          <p><strong>Email:</strong> {session.user?.email}</p>
        </Card>
      </DashboardLayout>
    </>
  );
}
