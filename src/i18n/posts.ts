import { getCollection } from 'astro:content';
// Works with zero posts too (empty collection -> []).
export const allPosts = async () => { try { return await getCollection('blog'); } catch { return []; } };
