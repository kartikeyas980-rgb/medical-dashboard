import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '@/styles/Layout.module.css';

interface NavbarProps {
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  const router = useRouter();

  const linkStyle = (path: string) => ({
    fontWeight: router.pathname === path ? 700 : 400,
    textDecoration: router.pathname === path ? 'underline' : 'none',
  });

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.navbarBrand}>
          <h1>MediDash</h1>
        </div>
        <div className={styles.navbarMenu}>
          <Link href="/chat" className={styles.navbarLink} style={linkStyle('/chat')}>
            AI Chat
          </Link>
          {onLogout && (
            <button onClick={onLogout} className={styles.navbarLink}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
