import matter from 'gray-matter';
import { marked } from 'marked';

const WRITING_FILES = import.meta.glob('/src/writing/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

function slugFromPath(path) {
	return path.split('/').pop().replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

function toDate(dateValue) {
	if (dateValue instanceof Date) return dateValue;
	return new Date(`${dateValue}T00:00:00.000Z`);
}

function formatDate(date) {
	return [date.getUTCDate(), date.getUTCMonth() + 1, date.getUTCFullYear()]
		.map((part) => String(part).padStart(2, '0'))
		.join('.');
}

function buildWriting([path, rawSource]) {
	const { data, content } = matter(rawSource);
	const date = toDate(data.date);
	const slug = data.slug || slugFromPath(path);

	return {
		slug,
		title: data.title || 'Untitled writing',
		excerpt: data.excerpt || '',
		date,
		dateLabel: formatDate(date),
		image: data.image || '',
		imageAlt: data.imageAlt || '',
		imageCaption: data.imageCaption || '',
		html: marked.parse(content),
		url: `/writing/${slug}/`
	};
}

const writings = Object.entries(WRITING_FILES)
	.map(buildWriting)
	.filter((writing) => !Number.isNaN(writing.date.getTime()))
	.sort((left, right) => right.date.getTime() - left.date.getTime());

export function getWritings() {
	return writings;
}

export function getWriting(slug) {
	return writings.find((writing) => writing.slug === slug) || null;
}

export function getWritingEntries() {
	return writings.map(({ slug }) => ({ slug }));
}
