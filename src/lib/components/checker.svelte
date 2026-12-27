<script lang="ts">
	import { levels, type StandardLevel } from '#lib/levels.ts';
	import type { WaveModel } from '#lib/wave.svelte.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { fade } from 'svelte/transition';

	let { waves, level }: { waves: WaveModel[]; level: StandardLevel } = $props();

	let correct: null | boolean = $state(null);
	let showHint = $state(false);

	let clientHeight = $state(80);

	function check() {
		correct = level.checkFn(waves);
		showHint = false;
		if (correct) {
			showHint = false;
		}
	}
</script>

<div style:height="{clientHeight}px" class="sm:hidden"></div>
<div
	bind:clientHeight
	class={[
		'fixed right-0 bottom-0 left-0 px-3 py-2 sm:sticky sm:right-auto sm:left-auto lg:pr-0 lg:pb-4 lg:pl-0',
		correct === true
			? 'transition-all not-lg:bg-green-600 not-lg:text-white'
			: correct === false
				? 'transition-all not-lg:bg-red-600 not-lg:text-white'
				: 'not-lg:bg-white'
	]}
>
	{#if showHint}
		<div class="px-2 pt-2 pb-4 text-sm" in:fade={{ duration: 200 }}>
			<div class="flex items-center pb-2">
				<div class="grow text-base font-semibold">Hint:</div>
				<button
					onclick={() => (showHint = false)}
					class="text-sm text-neutral-600 transition-all hover:text-black hover:underline"
				>
					Close
				</button>
			</div>
			<!--  eslint-disable-next-line svelte/no-at-html-tags -->
			{@html level.hint}
		</div>
	{/if}
	{#if correct !== null}
		<div class="pt-1 pb-3 text-lg font-semibold lg:hidden">
			{#if correct}
				Correct, well done!
			{:else}
				Incorrect. Try again.
			{/if}
		</div>
	{/if}
	<div class="flex w-full items-center gap-2">
		{#if level.index > 0}
			<button
				onclick={() => goto(resolve('/exersizes/[index]', { index: (level.index - 1).toString() }))}
				class="border border-black bg-white/80 px-4 py-2 text-black"
			>
				Previous
			</button>
		{/if}
		<div class="grow"></div>

		{#if correct}
			<div class="hidden text-lg font-semibold text-green-600 lg:block">Correct, well done!</div>
			{#if levels[level.index + 1]}
				<button
					class="animate-pulse border border-black bg-black px-4 py-2 text-white"
					onclick={() =>
						goto(resolve('/exersizes/[index]', { index: (level.index + 1).toString() }))}
				>
					Next
				</button>
			{:else}
				<button
					class="border border-black bg-black px-4 py-2 text-white"
					onclick={() => goto(resolve('/'))}
				>
					Finish
				</button>
			{/if}
		{:else}
			{#if correct === false}
				<div class="hidden pr-2 text-right text-lg font-semibold text-red-600 lg:block">
					Incorrect, try again.
				</div>
			{/if}
			{#if !showHint}
				<button
					class="border border-black bg-white/80 px-4 py-2 text-black"
					onclick={() => {
						showHint = true;
						correct = null;
					}}
				>
					Hint?
				</button>
			{/if}
			<button class="border border-black bg-black px-4 py-2 text-white" onclick={check}>
				Check
			</button>
		{/if}
	</div>
</div>
