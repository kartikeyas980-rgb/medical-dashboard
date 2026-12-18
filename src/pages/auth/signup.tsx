import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { Alert } from '@/components/common/Alert';
import apiClient from '@/utils/api';
import styles from '@/styles/Auth.module.css';

export default function SignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'USER',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await apiClient.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      setSuccess('Account created successfully! Redirecting to sign in...');
      setTimeout(() => {
        router.push('/auth/signin');
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Sign Up - MediDash</title>
      </Head>
      <div className={styles.authContainer}>
        <div className={styles.authLeft}>
          <div className={styles.authLeftContent}>
            <h1>MediDash</h1>
            <p>Join our healthcare community today</p>
          </div>
        </div>
        <div className={styles.authRight}>
          <form onSubmit={handleSubmit} className={styles.authForm}>
            <h2 className={styles.authFormTitle}>Create Account</h2>
            
            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} />}
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.authInput}
                required
              />
            </div>
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.authInput}
                required
              />
            </div>
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={styles.authInput}
              >
                <option value="USER">Patient</option>
                <option value="DOCTOR">Doctor</option>
              </select>
            </div>
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={styles.authInput}
                required
              />
            </div>
            
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel}>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={styles.authInput}
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className={styles.authButton}
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
            
            <div className={styles.authToggle}>
              Already have an account?{' '}
              <a href="/auth/signin">Sign In</a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
