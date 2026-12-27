<script lang="ts">
  import CodeSample from './CodeSample.svelte'
  import { installation } from './installation'

  let { slug }: { slug: string } = $props()
  const instructions = $derived(installation(slug))
</script>

<p class="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
  In a Tailwind CSS 4 project, copy the <code class="text-fg">:root</code> and
  <code class="text-fg">@theme inline</code> tokens from <code class="text-fg">src/app.css</code>.
  Choose Svelte 5 or React, install any listed packages and copy the files.
  Keep the relative paths so the imports resolve.
</p>
<div class="mt-4 overflow-hidden rounded-xl border border-line">
  <CodeSample {...instructions} />
</div>
