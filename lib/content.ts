import { statSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSON_SCHEMA, load } from 'js-yaml';
import { z } from 'zod';

const text = z.string().trim().min(1);
const schema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  excerpt: text.optional(),
  publishedAt: z.iso.date().optional(),
  category: text.optional(),
  featured: z.boolean().default(false),
  status: z.enum(['draft', 'published']).default('draft'),
  coverImage: z.string().regex(/^\/(?:[\w-]+\/)*[\w-][\w.-]*$/).optional(),
  alt: text.optional(),
  preview: z.boolean().default(false),
}).strict().refine((entry) => !entry.coverImage || !!entry.alt, 'Cover images require alt text');

export type Entry = z.infer<typeof schema> & { body: string };
type Collection = 'poems' | 'reflections';

export function loadCollection(collection: Collection, root = process.cwd()): Entry[] {
  const directory = join(root, 'content', collection);
  const slugs = new Set<string>();
  return readdirSync(directory).filter((file) => file.endsWith('.mdx')).map((file) => {
    const source = readFileSync(join(directory, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    const frontmatter = source.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
    if (!frontmatter) throw new Error(file + ': missing YAML frontmatter');
    let data: unknown;
    try {
      data = load(frontmatter[1], { schema: JSON_SCHEMA });
    } catch (error) {
      throw new Error(file + ': invalid YAML frontmatter', { cause: error });
    }
    const result = schema.safeParse(data);
    if (!result.success) throw new Error(file + ': ' + result.error.message);
    const entry = result.data;
    if (slugs.has(entry.slug)) throw new Error(file + ': duplicate slug ' + entry.slug);
    slugs.add(entry.slug);
    if (entry.coverImage && !statSync(join(root, 'public', entry.coverImage), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(file + ': missing cover image ' + entry.coverImage);
    }
    const body = source.slice(frontmatter[0].length).replace(/^\n+|\n+$/g, '');
    if (!body.trim()) throw new Error(file + ': empty body');
    return { ...entry, body };
  }).sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '') || a.slug.localeCompare(b.slug));
}

export function previewPoems() {
  return loadCollection('poems').filter((entry) => entry.preview && entry.status === 'published');
}

export function poemStanzas(body: string) {
  return body.split(/\n(?:[\t ]*\n)+/);
}
