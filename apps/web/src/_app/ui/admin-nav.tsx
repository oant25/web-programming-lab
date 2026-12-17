'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './admin-layout.module.scss';

const sections = [
  { href: '/admin/missions', name: 'Миссии' },
  { href: '/admin/launch-sites', name: 'Стартовые площадки' },
  { href: '/admin/operators', name: 'Операторы' },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Разделы бэкофиса">
      {sections.map(({ href, name }) => {
        const current = pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'location' : undefined;

        return (
          <Link className={styles.navLink} key={href} href={href} aria-current={current}>
            {name}
          </Link>
        );
      })}
    </nav>
  );
}
