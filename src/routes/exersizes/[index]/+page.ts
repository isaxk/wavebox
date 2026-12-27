import { levels } from '#lib/levels.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const { index } = params;

	const level = levels[parseInt(index)];

	if (level.customPage) {
		throw Error('This level requires a custom page');
	}

	return {
		level: level,
		title: level.name,
		sectionTitle: `Exersize ${level.index + 1}/${levels.length}`
	};
};
