'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import styles from './route-error.module.scss';

export interface RouteErrorProps {
  error: unknown;
  retry: () => void;
}

interface Props extends RouteErrorProps {
  homeHref: string;
  homeLabel: string;
}

export function RouteError({ error, retry, homeHref, homeLabel }: Props) {
  const digest = error instanceof Error && 'digest' in error && typeof error.digest === 'string'
    ? error.digest
    : undefined;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className={styles.error} role="alert">
      <h1>Что-то пошло не так</h1>
      <p>Страница не загрузилась из-за непредвиденной ошибки. Попробуйте ещё раз.</p>
      {digest && <p className={styles.digest}>Код ошибки: <code>{digest}</code></p>}
      <div className={styles.actions}>
        <button type="button" onClick={() => retry()}>Повторить</button>
        <Link href={homeHref}>{homeLabel}</Link>
      </div>
    </section>
  );
}
