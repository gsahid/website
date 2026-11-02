import { error } from '@sveltejs/kit';
import { getWriting, getWritingEntries } from '$lib/writings';

export const prerender = true;

export function entries() {
  return getWritingEntries();
}

export function load({ params }) {
  const writing = getWriting(params.slug);

  if (!writing) {
    throw error(404, 'Writing not found');
  }

  return { writing };
}
