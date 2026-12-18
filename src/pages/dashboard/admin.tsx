import Head from 'next/head';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/common/Card';
import { SystemStats } from '@/components/admin/SystemStats';
import { Analytics } from '@/components/admin/Analytics';
import styles from '@/styles/Dashboard.module.css';

export default function AdminDashboard() {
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
        <title>Admin Dashboard - MediDash</title>
      </Head>
      <DashboardLayout>
        <div className={styles.dashboardTitle}>Admin Dashboard</div>
        <div className={styles.dashboardGrid}>
          <SystemStats />
          <Analytics />
        </div>
      </DashboardLayout>
    </>
  );
}
