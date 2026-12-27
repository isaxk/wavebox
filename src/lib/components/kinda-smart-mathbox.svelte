<script lang="ts">
	import { onMount } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		value = 0,
		onChange = () => {},
		...rest
	}: Omit<HTMLInputAttributes, "value"> & { value?: number; onChange?: (v: number) => void }  = $props();

	let boxValue: string = $state('0');

	onMount(() => {
		boxValue = value?.toString() ?? '';
	});

	function parseForPi(v: string) {
		if (v === 'pi') {
			return Math.PI;
		} else if (v === '2pi') {
			return 2 * Math.PI;
		} else if (v === '3pi') {
			return 3 * Math.PI;
		} else if (v === '4pi') {
			return 4 * Math.PI;
		} else if (v === '5pi') {
			return 3 * Math.PI;
		} else if (v === '6pi') {
			return 3 * Math.PI;
		} else {
			return parseFloat(v);
		}
	}

	$effect(() => {
		let filtered: string = boxValue.toLowerCase().replaceAll(' ', '');
		if (filtered.includes('/')) {
			const fraction = filtered.split('/');
			onChange(parseForPi(fraction[0]) / parseForPi(fraction[1]));
		} else {
			onChange(parseForPi(filtered));
		}
	});
</script>

<input
	type="text"
	class="min-w-0 grow border-b border-transparent pt-1 pb-0.5 text-right transition-all outline-none hover:border-neutral-300 focus:border-black"
	bind:value={boxValue}
	{...rest}
/>
