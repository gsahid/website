function formatDate(date, options) {
	return new Intl.DateTimeFormat('en-US', {
		timeZone: 'UTC',
		...options
	}).format(date);
}

export function formatFieldNoteDate(date) {
	return formatDate(date, {
		month: 'long',
		day: 'numeric',
		year: 'numeric'
	});
}

export function formatFieldNotePostDate(date) {
	const day = String(date.getUTCDate()).padStart(2, '0');
	const month = String(date.getUTCMonth() + 1).padStart(2, '0');
	return `${day}.${month}.${date.getUTCFullYear()}`;
}

export function formatFieldNoteArchiveDate(date) {
	return formatDate(date, {
		month: 'short',
		year: 'numeric'
	});
}
