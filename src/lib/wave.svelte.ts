export interface GenericWaveModel {
	style: {
		color: string;
	};

	getDisplacement(x: number, time: number): number | null;
}

export class WaveModel implements GenericWaveModel {
	amplitude = $state<number | null>(null);
	wavelength = $state<number | null>(null);
	frequency = $state<number | null>(null);
	phase = $state<number | null>(null);
	style = $state({ color: 'black' });
	constructor(
		amplitude: number | null,
		wavelength: number | null,
		frequency: number | null,
		phase: number | null = 0,
		style = { color: 'black' }
	) {
		this.amplitude = amplitude;
		this.wavelength = wavelength;
		this.frequency = frequency;
		this.phase = phase;
		this.style = style;
	}

	getDisplacement(x: number, time: number) {
		if (
			this.amplitude !== null &&
			this.wavelength !== null &&
			this.frequency !== null &&
			this.phase !== null
		) {
			const k = (2 * Math.PI) / this.wavelength;
			const omega = 2 * Math.PI * this.frequency;

			return this.amplitude * 2 * Math.sin(k * x - omega * time + this.phase);
		}
		return null;
	}
}

export class SuperposedWave implements GenericWaveModel {
	constructor(
		public waves: WaveModel[],
		public style: {
			color: string;
		} = { color: 'black' }
	) {}

	getDisplacement(x: number, time: number) {
		let sum = 0;
		let validWaves = 0;

		for (const wave of this.waves) {
			if (
				wave.amplitude !== null &&
				wave.frequency !== null &&
				wave.wavelength !== null &&
				wave.phase !== null
			) {
				validWaves++;
			}
			sum += wave.getDisplacement(x, time) ?? 0;
		}

		if (validWaves > 1) {
			return sum;
		} else {
			return null;
		}
	}
}

export const defaultColors = [
	'#ff050d80',
	'#0044ff80',
	'#4ceb3480',
	'#fcca2680',
	'#fc742680',
	'#21bfb580',
	'#aa1ebd80'
];

export function chooseColor(waves: WaveModel[]) {
	let i = 0;
	while (waves.some((w) => w.style.color === defaultColors[i]) && i < defaultColors.length) {
		i++;
	}
	return defaultColors[i] ?? 'grey';
}
