import Link from 'next/link';
import type { ReactNode } from 'react';
import { AdminNav } from './admin-nav';
import styles from './admin-layout.module.scss';

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link className={styles.brand} href="/admin">
            <span>Космос</span>
            <span className={styles.workspace}>Бэкофис</span>
          </Link>
          <Link className={styles.publicLink} href="/">Публичный сайт</Link>
        </div>
      </header>
      <div className={styles.body}>
        <AdminNav />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
