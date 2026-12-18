import Head from 'next/head';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect, useState, useCallback } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { RecordsList } from '@/components/medical/RecordsList';
import { MedicalRecordUpload } from '@/components/medical/MedicalRecordUpload';
import styles from '@/styles/Dashboard.module.css';

export default function MedicalRecordsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [records, setRecords] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/medical-records/list');
      if (!res.ok) throw new Error('Failed to fetch records');
      const data = await res.json();
      setRecords(data || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchRecords();
    }
  }, [status, fetchRecords]);

  if (status === 'loading' || !session) return null;

  return (
    <>
      <Head>
        <title>Medical Records - MediDash</title>
      </Head>
      <DashboardLayout>
        <div className={styles.dashboardTitle}>Medical Records</div>
        <div className={styles.gridTwoColumn}>
          <div>
            <MedicalRecordUpload onUploaded={(r) => setRecords((prev) => (prev ? [r, ...prev] : [r]))} />
          </div>
          <div>
            {loading ? (
              <div>Loading records...</div>
            ) : error ? (
              <div style={{ color: 'red' }}>{error}</div>
            ) : (
              <RecordsList records={records || []} />
            )}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
