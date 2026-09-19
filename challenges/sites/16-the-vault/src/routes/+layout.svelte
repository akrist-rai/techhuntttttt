<script>
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Ambient } from '@techhunt/ui';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<Ambient />
<div class="vault-scanlines" aria-hidden="true"></div>
<div class="vault-bezel" aria-hidden="true"></div>
{@render children()}
