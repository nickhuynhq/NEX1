import { createClient } from '@sanity/client';

// Server-only: SANITY_TOKEN has write access, so it must never use the
// NEXT_PUBLIC_ prefix. Import this client from API routes and
// getServerSideProps only, never from a page component.
export const client = createClient({
  projectId: 'hh07r7fv',
  dataset: 'production',
  apiVersion: '2022-03-10',
  useCdn: false,
  token: process.env.SANITY_TOKEN,
});
