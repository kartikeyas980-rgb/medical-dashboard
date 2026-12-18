import Head from 'next/head';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Dashboard.module.css';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const userRole = (session.user as any)?.role;

  return (
    <>
      <Head>
        <title>Dashboard - MediDash</title>
      </Head>
      <DashboardLayout>
        <div className={styles.dashboardTitle}>
          Welcome, {session.user?.name}!
        </div>
        <div className={styles.dashboardGrid}>
          <Card>
            <h3>Quick Stats</h3>
            <p>Your health information at a glance</p>
          </Card>
          <Card>
            <h3>Recent Appointments</h3>
            <p>View your upcoming appointments</p>
          </Card>
          <Card>
            <h3>Medical Records</h3>
            <p>Access your medical history</p>
          </Card>
        </div>
      </DashboardLayout>
    </>
  );
}
