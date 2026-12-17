import Link from 'next/link';
import type { ReactNode } from 'react';
import { CatalogEmpty, CatalogError } from '@/shared/ui/catalog-state';
import styles from './admin-page.module.scss';

type Row = { id: string; name: string; summary: ReactNode };

interface AdminListProps {
  href: string;
  title: string;
  createLabel: string;
  emptyMessage: string;
  rows: readonly Row[] | null;
  saved: boolean;
}

export function AdminList({ href, title, createLabel, emptyMessage, rows, saved }: AdminListProps) {
  return (
    <>
      <div className={styles.heading}>
        <h1 className={styles.title}>{title}</h1>
        <Link className={styles.create} href={`${href}/new`}>{createLabel}</Link>
      </div>
      {saved && <p className={styles.saved} role="status">Изменения сохранены.</p>}
      {rows === null ? <CatalogError /> : rows.length ? (
        <ul className={styles.records} role="list">
          {rows.map(({ id, name, summary }) => (
            <li className={styles.record} key={id}>
              <div className={styles.recordBody}>
                <h2>{name}</h2>
                <div className={styles.summary}>{summary}</div>
              </div>
              <Link className={styles.edit} href={`${href}/${encodeURIComponent(id)}/edit`} aria-label={`Редактировать «${name}»`}>
                Редактировать
              </Link>
            </li>
          ))}
        </ul>
      ) : <CatalogEmpty message={emptyMessage} />}
    </>
  );
}

export function AdminEditor({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  return (
    <div className={styles.editor}>
      <Link className={styles.back} href={href}>← К списку</Link>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </div>
  );
}
