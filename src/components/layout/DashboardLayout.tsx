import React, { ReactNode } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import styles from '@/styles/Layout.module.css';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { data: session } = useSession();

  return (
    <div className={styles.dashboardLayout}>
      <Navbar onLogout={() => signOut()} />
      <div className={styles.dashboardContainer}>
        <Sidebar userRole={(session?.user as any)?.role} />
        <main className={styles.mainContent}>{children}</main>
      </div>
    </div>
  );
};
