import { getWritings } from '$lib/writings';

export function load() {
	return {
		writings: getWritings().map(({ dateLabel, title, url }) => ({ dateLabel, title, url }))
	};
}
