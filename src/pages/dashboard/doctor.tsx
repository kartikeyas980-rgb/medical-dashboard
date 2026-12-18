import Head from 'next/head';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Dashboard.module.css';

export default function DoctorDashboard() {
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
        <title>Doctor Dashboard - MediDash</title>
      </Head>
      <DashboardLayout>
        <div className={styles.dashboardTitle}>Doctor Dashboard</div>
        <Card>
          <h2>Consultations</h2>
          <p>Manage your patient consultations here</p>
        </Card>
      </DashboardLayout>
    </>
  );
}
