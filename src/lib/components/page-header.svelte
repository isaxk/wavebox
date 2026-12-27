<script lang="ts">
	let { title, description } = $props();
</script>

<div class="pb-4">
	<div class="hidden text-3xl font-semibold lg:block">{title}</div>
	<!--  eslint-disable-next-line svelte/no-at-html-tags -->
	<div class="px-4 pt-1 text-sm/5 lg:px-0 lg:text-base/4">{@html description}</div>
</div>
