<script lang="ts">
	import AddWaveButton from '#lib/components/add-wave-button.svelte';
	import Graph from '#lib/components/graph.svelte';
	import PageHeader from '#lib/components/page-header.svelte';
	import Wave from '#lib/components/wave.svelte';
	import type { Demo } from '#lib/demos.ts';
	import { chooseColor, WaveModel, type GenericWaveModel } from '#lib/wave.svelte.ts';

	let {
		data
	}: {
		data: { demo: Demo };
	} = $props();

	let waves: WaveModel[] = $derived(data.demo.waves);

	let allWaves: GenericWaveModel[] = $derived.by(() => {
		const derivedWaves = data.demo.derivedWaves(waves);
		return [...waves, ...derivedWaves];
	});
</script>

<PageHeader title={data.demo.name} description={data.demo.description} />

<div class="flex w-full justify-center">
	<Graph waves={allWaves} />
</div>
{#key data.demo.slug}
	<div class="grid grid-cols-2 gap-2 py-2 sm:grid-cols-3 md:grid-cols-4">
		{#each waves as wave, i (i)}
			<Wave index={i} {wave} />
		{/each}
		<AddWaveButton
			onclick={() => {
				waves = [...waves, new WaveModel(null, null, null, 0, { color: chooseColor(waves) })];
			}}
		/>
	</div>
{/key}
.fixed
