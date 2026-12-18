import Head from 'next/head';
import { useRouter } from 'next/router';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { Alert } from '@/components/common/Alert';
import styles from '@/styles/Auth.module.css';

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError(result.error);
    } else if (result?.ok) {
      router.push('/dashboard');
    }
  };

  return (
    <>
      <Head>
        <title>Sign In - MediDash</title>
      </Head>
      <div className={styles.authContainer}>
        <div className={styles.authLeft}>
          <div className={styles.authLeftContent}>
            <h1>MediDash</h1>
            <p>Your healthcare partner for better health management</p>
          </div>
        </div>
        <div className={styles.authRight}>
          <form onSubmit={handleSubmit} className={styles.authForm}>
            <h2 className={styles.authFormTitle}>Sign In</h2>
            
            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.authInput}
                required
              />
            </div>
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.authInput}
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className={styles.authButton}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
            
            <div className={styles.authToggle}>
              Don't have an account?{' '}
              <a href="/auth/signup">Sign Up</a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
