<script lang="ts">
	import Graph from '#lib/components/graph.svelte';
	import Wave from '#lib/components/wave.svelte';
	import { chooseColor, defaultColors, SuperposedWave, WaveModel } from '#lib/wave.svelte.ts';

	let waves: WaveModel[] = $state([new WaveModel(50, 400, 0.2, 0, { color: defaultColors[0] })]);

	let resultant = $derived(new SuperposedWave(waves, { color: 'black' }));
</script>

<Graph waves={[...waves, resultant]} width={800} height={400} />
<div class="grid grid-cols-2 gap-2 py-2 sm:grid-cols-3 md:grid-cols-4">
	{#each waves as wave, i (i)}
		<Wave
			index={i}
			{wave}
			allowDelete={waves.length > 1}
			onDelete={() => {
				waves = waves.filter((_, index) => index !== i);
			}}
		/>
	{/each}
	<button
		onclick={() => {
			waves.push(new WaveModel(null, null, null, null, { color: chooseColor(waves) }));
		}}
		class="flex h-45.5 items-center justify-center border border-neutral-200 text-xl/1 text-neutral-400 transition-all hover:bg-neutral-50"
	>
		+
	</button>
</div>
