import { SuperposedWave, WaveModel, type GenericWaveModel } from './wave.svelte';

type LevelBase = {
	name: string;
	description: string;
	hint?: string;
	index: number;
};

type StandardLevelOptions = {
	customPage: false;
	waves: WaveModel[];
	lockedWaves: WaveModel[];
	derivedWaves: (waves: WaveModel[]) => GenericWaveModel[];
	checkFn: (waves: WaveModel[]) => boolean;
};

export type Level = LevelBase & (StandardLevelOptions | { customPage: true });

export type StandardLevel = Level & StandardLevelOptions;

export const levels: Level[] = [
	{
		index: 0,
		name: 'Simple progressive',
		hint: 'Think about the wave speed equation: <b>v=f&lambda;</b>',
		customPage: false,
		description: 'Set the variables so this wave has a <b>speed of 200</b>',
		waves: [new WaveModel(50, 50, null, 0, { color: 'red' })],
		checkFn: (waves) => {
			const wave = waves[0];
			if (
				wave &&
				wave.frequency !== null &&
				wave.wavelength !== null &&
				wave.frequency * wave.wavelength === 200
			) {
				return true;
			}
			return false;
		},
		lockedWaves: [],
		derivedWaves: () => []
	},
	{
		index: 1,
		name: 'Complete constructive interference',
		customPage: false,
		hint: 'Think about the rules for complete constructive interference: equal amplitude and a constantly 0 phase difference',
		description:
			'Set the variables of Wave 2 so that the resultant wave is coherent and has double the amplitude',
		lockedWaves: [new WaveModel(50, 200, 0.8, 0, { color: '#ff050d80' })],
		waves: [new WaveModel(null, null, null, null, { color: '#0044ff80' })],
		checkFn: (waves) => {
			const wave1 = waves[0];
			const wave2 = waves[1];
			if (
				wave1 &&
				wave2 &&
				wave1.amplitude !== null &&
				wave1.frequency !== null &&
				wave1.wavelength !== null &&
				wave1.amplitude === wave2.amplitude &&
				wave1.frequency === wave1.frequency &&
				wave1.wavelength === wave2.wavelength
			) {
				return true;
			}
			return false;
		},
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		index: 2,
		name: 'Complete destructive interference',
		customPage: false,
		hint: 'Think about the rules for complete destructive interference: equal amplitude and a <b>constant phase difference</b>. What must that phase difference be for <b>the crests to line up with the throughs</b> of the other wave, and vice-versa?',
		description: 'Set the variables of Wave 2 so that the result wave has an amplitude of 0',
		lockedWaves: [new WaveModel(50, 350, 0.3, 0, { color: '#ff050d80' })],
		waves: [new WaveModel(null, null, null, null, { color: '#0044ff80' })],
		checkFn: (waves) => {
			const wave1 = waves[0];
			const wave2 = waves[1];
			console.log(Math.abs(wave2.phase! - wave1.phase!) % (3 * 3.14));
			if (
				wave1 &&
				wave2 &&
				wave1.amplitude !== null &&
				wave1.frequency !== null &&
				wave1.wavelength !== null &&
				wave1.phase !== null &&
				wave2.phase !== null &&
				wave1.amplitude === wave2.amplitude &&
				wave1.frequency === wave1.frequency &&
				wave1.wavelength === wave2.wavelength
			) {
				const phaseDiff = Math.abs(wave2.phase - wave1.phase);
				if (Math.floor(phaseDiff / 3.14) % 2 !== 0) {
					if (phaseDiff % 3.14 <= 0.01) {
						return true;
					}
				}
			}
			return false;
		},
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		index: 3,
		name: 'Partial interference',
		customPage: false,
		description:
			'Set up two waves that will partially interfere to produce a resultant wave with amplitude 60',
		hint: 'Think about the <b>principle of superposition</b>: the <b>sum</b> of the displacements of two (or more) waves at a point is <b>equal to the displacement of the resultant wave</b> at that point.',
		lockedWaves: [new WaveModel(40, 175, 0.8, 0, { color: '#ff050d80' })],
		waves: [new WaveModel(null, null, null, null, { color: '#0044ff80' })],
		checkFn: (waves) => {
			const wave1 = waves[0];
			const wave2 = waves[1];
			console.log(Math.abs(wave2.phase! - wave1.phase!) % (3 * 3.14));
			if (
				wave1 &&
				wave2 &&
				wave1.amplitude !== null &&
				wave2.amplitude !== null &&
				wave1.frequency !== null &&
				wave1.wavelength !== null &&
				wave1.phase !== null &&
				wave2.phase !== null &&
				wave1.frequency === wave1.frequency &&
				wave1.wavelength === wave2.wavelength
			) {
				const phaseDiff = Math.abs(wave2.phase - wave1.phase);
				if (phaseDiff % 3.14 <= 0.01) {
					if (Math.floor(phaseDiff / 3.14) % 2 === 0) {
						if (wave2.amplitude + wave1.amplitude === 60) {
							return true;
						}
					} else {
						if (wave1.amplitude - wave2.amplitude === 60) {
							return true;
						}
					}
				}
			}
			return false;
		},
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	},
	{
		index: 4,
		name: 'Partial interference #2',
		customPage: false,
		hint: 'Think about the <b>type of interference</b> you use to form a wave with 0 amplitude.<br/>How can that be used to form a wave with a lower amplitude than 50?',
		description:
			'Set up two waves that will partially interfere to produce a resultant wave with amplitude 35',
		lockedWaves: [new WaveModel(50, 250, 0.4, 0, { color: '#ff050d80' })],
		waves: [new WaveModel(null, null, null, null, { color: '#0044ff80' })],
		checkFn: (waves) => {
			const wave1 = waves[0];
			const wave2 = waves[1];
			console.log(Math.abs(wave2.phase! - wave1.phase!) % (3 * 3.14));
			if (
				wave1 &&
				wave2 &&
				wave1.amplitude !== null &&
				wave2.amplitude !== null &&
				wave1.frequency !== null &&
				wave1.wavelength !== null &&
				wave1.phase !== null &&
				wave2.phase !== null &&
				wave1.frequency === wave1.frequency &&
				wave1.wavelength === wave2.wavelength
			) {
				const phaseDiff = Math.abs(wave2.phase - wave1.phase);
				if (phaseDiff % 3.14 <= 0.01) {
					if (Math.floor(phaseDiff / 3.14) % 2 === 0) {
						if (wave2.amplitude + wave1.amplitude === 35) {
							return true;
						}
					} else {
						if (wave1.amplitude - wave2.amplitude === 35) {
							return true;
						}
					}
				}
			}
			return false;
		},
		derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
	}
];
