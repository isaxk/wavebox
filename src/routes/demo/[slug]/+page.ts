import { demos } from '#lib/demos.ts';
import { type Demo } from '#lib/demos.ts';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad<{ demo: Demo }> = ({ params }) => {
	const { slug } = params;

	const demo = demos.find((d) => d.slug === slug);

	if (!demo) {
		return error(404, 'Page not found');
	}

	return {
		demo,
		title: demo.name,
		sectionTitle: 'Demo'
	};
};
