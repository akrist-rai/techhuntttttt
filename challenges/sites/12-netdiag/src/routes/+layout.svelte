<script>
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Ambient } from '@techhunt/ui';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<Ambient />
{@render children()}
