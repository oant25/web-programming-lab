import type { Metadata } from 'next';
import { getLaunch } from '@/entities/launch/index.server';

const descriptionLength = 160;

export async function generateMissionMetadata(id: string): Promise<Metadata> {
  const result = await getLaunch(id);

  if (!result.ok) {
    return { title: result.status === 404 ? 'Миссия не найдена' : 'Миссия' };
  }

  const { name, description } = result.data;

  return {
    title: name,
    description: description.length > descriptionLength
      ? `${description.slice(0, descriptionLength - 1).trimEnd()}…`
      : description,
  };
}
