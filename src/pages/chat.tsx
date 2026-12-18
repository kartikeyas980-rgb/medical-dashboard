import Head from 'next/head';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ChatInterface } from '@/components/chat/ChatInterface';
import styles from '@/styles/Dashboard.module.css';

export default function ChatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading' || !session) return null;

  return (
    <>
      <Head>
        <title>AI Chat - MediDash</title>
      </Head>
      <DashboardLayout>
        <div className={styles.dashboardTitle}>AI Diagnostic Chat</div>
        <ChatInterface />
      </DashboardLayout>
    </>
  );
}
