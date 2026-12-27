// See https://svelte.dev/docs/kit/types#app.d.ts

import type { Demo } from '#lib/demos.ts';
import type { Level } from '#lib/levels.ts';

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			level?: Level;
			demo?: Demo;
			title?: string;
			sectionTitle?: string;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
