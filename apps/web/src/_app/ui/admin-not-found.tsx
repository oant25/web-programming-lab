import Link from 'next/link';

export function AdminNotFound() {
  return (
    <>
      <h1>Запись не найдена</h1>
      <Link href="/admin">Вернуться к записям</Link>
    </>
  );
}
