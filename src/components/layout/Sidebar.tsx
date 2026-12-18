import React from 'react';
import Link from 'next/link';
import styles from '@/styles/Layout.module.css';

interface SidebarProps {
  userRole?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ userRole = 'USER' }) => {
  const getMenuItems = () => {
    const commonItems = [
      { href: '/dashboard', label: 'Dashboard' },
      { href: '/chat', label: 'AI Chat' },
    ];

    const roleItems: Record<string, any[]> = {
      USER: [
        { href: '/dashboard/user', label: 'My Profile' },
        { href: '/medical-records', label: 'Medical Records' },
        { href: '/appointments', label: 'Appointments' },
      ],
      DOCTOR: [
        { href: '/dashboard/doctor', label: 'Consultations' },
        { href: '/patients', label: 'My Patients' },
      ],
      ADMIN: [
        { href: '/dashboard/admin', label: 'Admin Panel' },
        { href: '/users', label: 'Users' },
        { href: '/doctors', label: 'Doctor Verification' },
      ],
    };

    return [...commonItems, ...(roleItems[userRole] || [])];
  };

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.sidebarNav}>
        {getMenuItems().map((item) => (
          <Link key={item.href} href={item.href} className={styles.sidebarLink}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};
