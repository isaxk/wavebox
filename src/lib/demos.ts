import { SuperposedWave, WaveModel, type GenericWaveModel } from './wave.svelte';

export type Demo = {
	slug: string;
	name: string;
	description?: string;
	waves: WaveModel[];
	derivedWaves: (waves: WaveModel[]) => GenericWaveModel[];
};

export const demos: Demo[] = [
	// {
	// 	slug: 'progressive',
	// 	name: 'Simple progressive',
	// 	description: 'The simpliest demonstration of a wave',
	// 	waves: [new WaveModel(50, 400, 0.5, 0, { color: 'red' })],
	// 	derivedWaves: () => []
	// },
	{
		slug: 'superposition',
		name: 'Superpositon',
		description:
			'The sum of the displacements of two waves at a point is equal to the displacement of the resultant wave at that point.',
		waves: [
			new WaveModel(25, 200, 0.7, 0, { color: '#ff050d80' }),
			new WaveModel(25, 100, 0.7, 0, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'superposition-2',
		name: 'Superpositon #2',
		description:
			'The sum of the displacements of two waves at a point is equal to the displacement of the resultant wave at that point.',
		waves: [
			new WaveModel(50, 600, 0.3, 0, { color: '#ff050d80' }),
			new WaveModel(5, 25, 2, 0, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'constructive',
		name: 'Constructive Interference',
		description: 'Superposition of coherent waves.',
		waves: [
			new WaveModel(20, 200, 0.7, 0, { color: '#ff050d80' }),
			new WaveModel(30, 200, 0.7, 0, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'complete-constructive',
		name: 'Complete Constructive Interference',
		description: 'Superposition of coherent waves with the same amplitude',
		waves: [
			new WaveModel(25, 350, 0.5, 0, { color: '#ff050d80' }),
			new WaveModel(25, 350, 0.5, 0, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'destructive',
		name: 'Destructive Interference',
		description:
			'Superposition of coherent waves with the phase difference being an odd multiple of the wavelength (in angular units)',
		waves: [
			new WaveModel(20, 200, 0.7, 0, { color: '#ff050d80' }),
			new WaveModel(30, 200, 0.7, Math.PI, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'complete-destructive',
		name: 'Complete Destructive Interference',
		description: 'Destructive interference when both waves have the same amplitude',
		waves: [
			new WaveModel(25, 350, 0.4, 0, { color: '#ff050d80' }),
			new WaveModel(25, 350, 0.4, Math.PI, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'superposition-with-3',
		name: 'Superpositon with 3 waves',
		description:
			'The sum of the displacements of all waves at a point is equal to the displacement of the resultant wave at that point.',
		waves: [
			new WaveModel(30, 200, 0.7, 0, { color: '#ff050d80' }),
			new WaveModel(20, 125, 0.8, 0, { color: '#0044ff80' }),
			new WaveModel(50, 1000, 0.5, 0, { color: '#4ceb3480' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		slug: 'standing',
		name: 'Standing',
		description:
			'Also known as stationary. Two similar waves travelling in opposite directions forming a resultant wave with nodes and antinodes.',
		waves: [
			new WaveModel(25, 400, 0.3, 0, { color: '#ff050d80' }),
			new WaveModel(25, 400, -0.3, 0, { color: '#0044ff80' })
		],
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	}
];
