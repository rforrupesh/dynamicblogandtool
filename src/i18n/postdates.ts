import gd from '../data/post-dates.json';
const G: Record<string, { created: string; updated: string }> = gd as any;
// published = front-matter date if given, else first git commit; updated = last git commit, else front-matter, else published
export const pd = (p: any) => {
  const g = G[p.id], d = p.data;
  const date = d.date ?? (g ? new Date(g.created) : new Date());
  const updated = g ? new Date(g.updated) : (d.updated ?? date);
  return { date, updated: +updated < +date ? date : updated };
};
