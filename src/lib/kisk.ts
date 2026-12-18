import { getCollection } from 'astro:content';
import { kiskPath, t, type Lang } from './kisk-i18n';

type Item = { label: string; done: boolean };
const countOpen = (items: Item[]) => items.filter((item) => !item.done).length;

/** The four semesters with their subjects, the note about the whole semester and the checklist totals. */
export async function getSemesters(lang: Lang) {
  const subjects = (await getCollection('kiskSubjects'))
    .filter((s) => s.data.lang === lang)
    .sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0) || a.data.title.localeCompare(b.data.title));
  const notes = (await getCollection('kiskSemesters')).filter((s) => s.data.lang === lang);

  return t[lang].sem.map((name, i) => {
    const n = i + 1;
    const path = `${kiskPath[lang]}${name.toLowerCase().replace(' ', '-')}/`;
    const own = subjects
      .filter((s) => s.data.semester === n)
      .map((entry) => ({ entry, path: `${path}${entry.data.code.toLowerCase()}/`, open: countOpen(entry.data.checklist) }));
    const note = notes.find((s) => s.data.semester === n);
    const items = [...own.flatMap((s) => s.entry.data.checklist), ...(note?.data.checklist ?? [])];
    return { n, name, path, subjects: own, note, total: items.length, open: countOpen(items) };
  });
}

/** One page per semester that has subjects, plus one page per subject. */
export async function semesterPaths(lang: Lang) {
  const last = (path: string) => path.split('/').at(-2)!;
  return (await getSemesters(lang)).filter((sem) => sem.subjects.length > 0).flatMap((sem) => [
    { params: { semester: last(sem.path), subject: undefined }, props: { n: sem.n } },
    ...sem.subjects.map((s) => ({ params: { semester: last(sem.path), subject: last(s.path) }, props: { n: sem.n, code: s.entry.data.code } })),
  ]);
}
