import Head from 'next/head';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { Button } from '@/components/common/Button';
import styles from '@/styles/Dashboard.module.css';

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push('/dashboard');
    }
  }, [session, router]);

  return (
    <>
      <Head>
        <title>MediDash - Medical Dashboard</title>
        <meta name="description" content="Healthcare platform with medical records, appointments, and AI chat" />
      </Head>
      <div className={styles.homeContainer}>
        <div className={styles.heroSection}>
          <h1>Welcome to MediDash</h1>
          <p>Your comprehensive healthcare management platform</p>
          <div className={styles.heroButtons}>
            <Link href="/auth/signin">
              <Button variant="primary">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="secondary">Sign Up</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
