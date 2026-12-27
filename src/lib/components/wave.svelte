<script lang="ts">
	import type { WaveModel } from '#lib/wave.svelte.ts';
	import KindaSmartMathbox from './kinda-smart-mathbox.svelte';

	let {
		locked = false,
		allowDelete = true,
		index,
		onDelete = () => {},
		wave = $bindable()
	}: {
		locked?: boolean;
		index: number;
		wave: WaveModel;
		onDelete?: () => void;
		allowDelete?: boolean;
	} = $props();
</script>

<div
	class={[
		'flex flex-col border p-3 text-sm tabular-nums sm:text-base',
		locked ? 'border-neutral-400 text-neutral-600' : 'group border-black text-black'
	]}
>
	<div class="flex items-center gap-2 pb-2">
		<div class="size-3 rounded-full sm:size-4" style:background={wave.style.color}></div>
		<div class="text-lg/5 font-medium sm:text-xl/5">Wave {index + 1}</div>
		<div class="grow"></div>
		{#if locked}
			<div class="text-sm text-neutral-400 italic">Locked</div>
		{:else if allowDelete}
			<button
				class="text-sm text-neutral-600 opacity-0 transition-all group-hover:opacity-100 hover:text-black hover:underline"
				onclick={onDelete}
			>
				Delete
			</button>
		{/if}
	</div>
	<label class="flex items-center gap-1 text-nowrap">
		<div class="min-w-3 text-center">a</div>
		- Amplitude
		<input
			disabled={locked}
			class="min-w-0 grow border-b border-transparent pt-1 pb-0.5 text-right transition-all outline-none hover:border-neutral-300 focus:border-black"
			type="number"
			bind:value={wave.amplitude}
		/>
	</label>

	<label class="flex items-center gap-1 text-nowrap">
		<div class="min-w-3 text-center">&lambda;</div>
		- Wavelength
		<input
			disabled={locked}
			class="min-w-0 grow border-b border-transparent pt-1 pb-0.5 text-right transition-all outline-none hover:border-neutral-300 focus:border-black"
			type="number"
			bind:value={wave.wavelength}
		/>
	</label>

	<label class="flex items-center gap-1 text-nowrap">
		<div class="min-w-3 text-center">f</div>
		- Frequency
		<input
			disabled={locked}
			class="min-w-0 grow border-b border-transparent pt-1 pb-0.5 text-right transition-all outline-none hover:border-neutral-300 focus:border-black"
			type="number"
			bind:value={wave.frequency}
		/>
	</label>

	<label class="flex items-center gap-1 text-nowrap">
		<div class="min-w-3 text-center">&phi;</div>
		- Phase
		<KindaSmartMathbox
			disabled={locked}
			value={wave.phase ?? undefined}
			onChange={(v: number) => {
				wave.phase = v;
			}}
		/>
	</label>
</div>
