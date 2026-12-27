<script lang="ts">
	let { onclick }: { onclick: () => void } = $props();
</script>

<button
	{onclick}
	class="flex h-45.5 items-center justify-center border border-neutral-200 text-lg/1 text-neutral-400 transition-all hover:bg-neutral-50"
>
	Add
</button>
