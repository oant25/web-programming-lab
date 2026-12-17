import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './public-layout.module.scss';

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link className={styles.brand} href="/">
            Космос
          </Link>
          <nav className={styles.nav} aria-label="Разделы сайта">
            <Link className={styles.navLink} href="/missions">
              Миссии
            </Link>
            <Link className={styles.navLink} href="/launch-sites">
              Площадки
            </Link>
            <Link className={styles.navLink} href="/operators">
              Операторы
            </Link>
            <Link className={styles.navLink} href="/planets">
              Планеты
            </Link>
          </nav>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
    </>
  );
}
