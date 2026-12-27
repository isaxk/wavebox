<script lang="ts">
	import Checker from '#lib/components/checker.svelte';
	import Graph from '#lib/components/graph.svelte';
	import PageHeader from '#lib/components/page-header.svelte';
	import Wave from '#lib/components/wave.svelte';
	import type { StandardLevel } from '#lib/levels.ts';
	import type { GenericWaveModel } from '#lib/wave.svelte.ts';

	let {
		data
	}: {
		data: { level: StandardLevel };
	} = $props();

	let waves = $derived.by(() => [...data.level.waves]);

	let allWaves: GenericWaveModel[] = $derived.by(() => {
		const derivedWaves = data.level.derivedWaves([...waves, ...data.level.lockedWaves]);
		return [...data.level.lockedWaves, ...waves, ...derivedWaves];
	});
</script>

<PageHeader
	title="{data.level.index + 1}. {data.level.name}"
	description={data.level.description}
/>

<div class="flex w-full justify-center">
	<Graph waves={allWaves} />
</div>
{#key data.level.index}
	<div class="grid grid-cols-2 gap-2 py-2 sm:grid-cols-3 md:grid-cols-4">
		{#each data.level.lockedWaves as wave, i (i)}
			<Wave index={i} {wave} locked allowDelete={false} />
		{/each}
		{#each waves as wave, i (i)}
			<Wave index={data.level.lockedWaves.length + i} {wave} allowDelete={false} />
		{/each}
	</div>
{/key}
<div class="grow"></div>

{#key waves}
	<Checker level={data.level} waves={[...data.level.lockedWaves, ...waves]} />
{/key}
