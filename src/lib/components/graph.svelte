<script lang="ts">
	import type { GenericWaveModel } from '#lib/wave.svelte.ts';
	import { innerWidth } from 'svelte/reactivity/window';

	let {
		width = 800,
		height = 400,
		waves = []
	}: { width?: number; height?: number; waves?: GenericWaveModel[] } = $props();

	let canvas: HTMLCanvasElement;

	function render(ctx: CanvasRenderingContext2D, waves: GenericWaveModel[], time: number) {
		ctx.clearRect(0, 0, width, height);

		for (const wave of waves) {
			// displacement=0 line
			ctx.beginPath();
			ctx.strokeStyle = '#00000040';
			ctx.lineWidth = 0.5;
			ctx.moveTo(0, height / 2);
			ctx.lineTo(width, height / 2);
			ctx.stroke();

			ctx.beginPath();
			ctx.lineWidth = 1;
			ctx.strokeStyle = wave.style.color;

			for (let x = 0; x <= width; x++) {
				const displacement = wave.getDisplacement(x, time);
				if (displacement === null) continue;
				const y = height / 2 - displacement;

				if (x === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}

			ctx.stroke();
		}
	}

	$effect(() => {
		let animationId: number;
		let startTime = performance.now();
		function animate(now: number) {
			const ctx = canvas.getContext('2d');
			if (!ctx) return;

			ctx?.clearRect(0, 0, width, height);

			const time = (now - startTime) / 1000;
			render(ctx, waves, time);

			animationId = requestAnimationFrame(animate);
		}
		animationId = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(animationId);
	});
</script>

<canvas
	class="border-y border-black sm:border-x"
	bind:this={canvas}
	width={Math.min(innerWidth.current ?? 800, 800)}
	{height}
></canvas>
