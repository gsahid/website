import matter from 'gray-matter';
import { marked } from 'marked';

const WRITING_FILES = import.meta.glob('/src/writing/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

const STORYGRAPH_BOOKS = [
	['The Wall', 'Marlen Haushofer'],
	['The Story of a New Name', 'Elena Ferrante'],
	['Those Who Leave and Those Who Stay', 'Elena Ferrante'],
	['The Story of the Lost Child', 'Elena Ferrante'],
	['The Employees', 'Olga Ravn'],
	['Under the Eye of the Big Bird', 'Hiromi Kawakami'],
	["Giovanni's Room", 'James Baldwin'],
	['Big Chief', 'Jon Hickey'],
	['On the Calculation of Volume IV', 'Solvej Balle'],
	['On the Calculation of Volume V', 'Solvej Balle'],
	['The Garden Against Time', 'Olivia Laing'],
	['The Alternatives', 'Caoilinn Hughes'],
	['London Falling', 'Patrick Radden Keefe'],
	['Flesh', 'David Szalay'],
	['Whistler', 'Ann Patchett'],
	['The Things We Never Say', 'Elizabeth Strout'],
	['Audition', 'Katie Kitamura'],
	['Weimar', 'Katja Hoyer'],
	['SPQR', 'Mary Beard'],
	['Saha', 'Cho Nam-joo'],
	['The Castle', 'Franz Kafka'],
	['Griffin & Sabine', 'Nick Bantock'],
	['Big Swiss', 'Jen Beagin'],
	['If We Burn', 'Vincent Bevins'],
	['Bonsai', 'Alejandro Zambra'],
	['Contrapposto', 'Dave Eggers'],
	['Transcription', 'Ben Lerner'],
	['There Is a Monster Behind the Door', 'Gaëlle Bélem'],
	['Laut Bercerita', 'Leila Chudori'],
	['Kim Ji-young, Born 1982', 'Cho Nam-joo'],
	['Intimacies', 'Katie Kitamura'],
	['Life of M', 'Rachel Cusk'],
	['Switzy', 'Emma Cline'],
	['Fierceland', 'Omar Musa'],
	['One Hundred Years of Solitude', 'Gabriel García Márquez'],
	['Air', 'Christian Kracht'],
	['The Discomfort of Evening', 'Lucas Rijneveld'],
	['Amsterdam', 'Ian McEwan'],
	['Endling', 'Maria Reva'],
	['Representations of the Intellectual', 'Edward W. Said'],
	['Cantik itu Luka', 'Eka Kurniawan']
];

function storygraphUrl(title, author) {
	return `https://app.thestorygraph.com/browse?search_term=${encodeURIComponent(`${title} ${author}`)}`;
}

function linkStorygraphBooks(html) {
	return STORYGRAPH_BOOKS.reduce((linkedHtml, [title, author]) => {
		const escapedTitle = title.replace(/&/g, '&amp;').replace(/'/g, '&#39;');
		const bookMarkup = `<em>${escapedTitle}</em>`;
		const original = `${bookMarkup}, by ${author}`;
		const replacement = `<a href="${storygraphUrl(title, author)}">${bookMarkup}</a>, by <strong>${author}</strong>`;
		return linkedHtml.replaceAll(original, replacement);
	}, html);
}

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
		html: data.title === '2026 Reads' ? linkStorygraphBooks(marked.parse(content)) : marked.parse(content),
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
