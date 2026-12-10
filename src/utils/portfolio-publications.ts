import { getCollection } from 'astro:content';

import bibRaw from '../data/papers.bib?raw';
import { type BibEntry, parseBibtex } from './bibtex';

export async function getPortfolioPublications() {
  const legacy = new Map(
    parseBibtex(bibRaw).map((entry) => [entry.key, { entry, content: undefined }]),
  );
  const configured = await getCollection('publications', ({ data }) => !data.draft);
  for (const { id } of configured) legacy.delete(id);

  return [
    ...legacy.values(),
    ...configured.map(({ id, data }) => {
      const entry: BibEntry = { key: id, type: 'article', fields: { title: data.title } };
      if (data.description) entry.fields.abstract = data.description;
      if (data.authors.length) entry.fields.author = data.authors.join(' and ');
      if (data.year) entry.fields.year = String(data.year);
      if (data.venue) entry.fields.journal = data.venue;
      if (data.doi) entry.fields.doi = data.doi;
      if (data.selected) entry.fields.selected = 'true';
      return { entry, content: data };
    }),
  ];
}
