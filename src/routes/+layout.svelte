<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { levels } from '#lib/levels.ts';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { onNavigate } from '$app/navigation';
	import { demos } from '#lib/demos.ts';

	let { children }: LayoutProps = $props();

	let showMenu = $state(false);
	let clientHeight = $state(0);

	onNavigate(() => {
		showMenu = false;
	});

	const navigation = $derived([
		{
			type: 'singular',
			label: 'Playground',
			url: resolve('/')
		},
		{
			type: 'section',
			label: 'Demos',
			url: resolve('/demo/[slug]', { slug: demos[0].slug }),
			items: demos.map((demo) => ({
				label: demo.name,
				url: resolve('/demo/[slug]', { slug: demo.slug })
			})),
			showItems: page.data.demo !== undefined
		},
		{
			type: 'section',
			label: 'Exersizes',
			url: resolve('/exersizes/[index]', { index: '0' }),
			items: levels.map((level) => ({
				label: (level.index + 1).toString() + '. ' + level.name,
				url: resolve('/exersizes/[index]', { index: level.index.toString() })
			})),
			showItems: page.data.level !== undefined
		}
	]);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#snippet menu(showAll: boolean = false)}
	<div class="flex h-full flex-col">
		{#each navigation as item, i (i)}
			{#if item.type === 'singular'}
				<a
					href={item.url}
					class={[
						' flex items-center gap-2 px-2 py-2 pr-4',
						page.url.pathname === item.url
							? 'font-semibold underline'
							: 'font-medium text-neutral-600 hover:text-black'
					]}
				>
					{item.label}
				</a>
			{:else}
				<a
					href={item.url}
					class={[
						'flex items-center gap-2 px-2 py-2 pr-4 ',
						item.showItems ? 'font-semibold' : 'font-medium text-neutral-600 hover:text-black'
					]}
				>
					{item.label}
				</a>
				{#if item.showItems || showAll}
					<div class="mb-2 ml-3 flex flex-col gap-1 border-l border-black/25 pl-1">
						{#each item.items as subItem, i (i)}
							<a
								href={subItem.url}
								class={[
									'block px-2 py-1 text-sm tabular-nums',
									page.url.pathname === subItem.url
										? 'underline'
										: 'font-normal text-neutral-600 hover:text-black'
								]}
							>
								{subItem.label}
							</a>
						{/each}
					</div>
				{/if}
			{/if}
		{/each}

		<div class="grow"></div>

		<div class="px-2 pb-4 text-sm">
			<div class="text-xs">&copy; Isaac Boorman 2027</div>
			<div class="flex items-center gap-1">
				<a class="underline" href="https://github.com/isaxk/wavebox">Github</a>
			</div>
		</div>
	</div>
{/snippet}

<div class="flex justify-center">
	<div class="hidden min-h-screen min-w-2xs flex-col lg:flex">
		<div class="flex h-16 items-center px-2 pt-2">
			<a href={resolve('/')} class="text-2xl font-semibold hover:text-neutral-700">Wavebox</a>
		</div>
		<div class="min-h-0 grow">
			{@render menu()}
		</div>
	</div>
	<div class="flex min-h-screen w-208 flex-col lg:p-4 lg:pb-0">
		<div
			bind:clientHeight
			class="sticky top-0 flex min-h-14 w-full items-center bg-white p-4 lg:hidden"
		>
			{#if page.data.title}
				<div class="pr-2">
					{#if page.data.sectionTitle}
						<div class="text-xs/4 font-medium">{page.data.sectionTitle}</div>
					{/if}
					<div class="text-base/4 font-semibold">
						{page.data.title}
					</div>
				</div>
			{:else}
				<div class="text-xl font-semibold">Wavebox</div>
			{/if}

			<div class="grow"></div>
			<button class="p-2 pr-0 text-sm" onclick={() => (showMenu = !showMenu)}>Menu</button>
		</div>
		{#if showMenu}
			<div class="fixed inset-0 z-100 flex flex-col bg-white">
				<div style:height="{clientHeight}px" class="flex min-h-14 items-center p-4">
					<a href={resolve('/')} class="text-xl font-semibold">Wavebox</a>
					<div class="grow"></div>
					<button class="p-2 pr-0 text-sm" onclick={() => (showMenu = !showMenu)}>Close</button>
				</div>
				<div class="min-h-0 grow overflow-y-scroll px-2">
					{@render menu(true)}
				</div>
			</div>
		{/if}
		{@render children()}
	</div>
</div>
