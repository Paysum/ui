<script lang="ts">
  let {
    svelte,
    react,
    onclose,
  }: { svelte: string; react: string; onclose?: () => void } = $props()
  const languages = ['svelte', 'react'] as const
  let lang = $state<(typeof languages)[number]>('svelte')
  let feedback = $state('')
  let timer: ReturnType<typeof setTimeout> | undefined
  let request = 0
  const code = $derived(lang === 'svelte' ? svelte : react)

  function reset() {
    request++
    clearTimeout(timer)
    feedback = ''
  }
  // SvelteKit can reuse the component when the next component page loads.
  $effect(() => {
    void code
    return reset
  })

  async function copy() {
    reset()
    const id = request
    const source = code
    try {
      await navigator.clipboard.writeText(source)
      if (request !== id || code !== source) return
      feedback = 'Copied'
      timer = setTimeout(reset, 1600)
    } catch {
      if (request === id && code === source) feedback = 'Clipboard unavailable. Select the code below to copy it.'
    }
  }
</script>

<div>
  <div class="flex min-w-0 flex-wrap items-center gap-1 border-b border-line px-3 py-2">
    <div class="flex flex-wrap gap-1" role="group" aria-label="Source language">
      {#each languages as item (item)}
        <button
          type="button"
          aria-pressed={lang === item}
          class="min-h-8 rounded-md px-2.5 any-pointer-coarse:min-h-11 text-sm text-muted-foreground aria-pressed:bg-background aria-pressed:text-fg aria-pressed:shadow-sm"
          onclick={() => {
            reset()
            lang = item
          }}
        >
          {item === 'svelte' ? 'Svelte' : 'React'}
        </button>
      {/each}
    </div>
    <div class="ml-auto flex flex-wrap gap-1">
      <button type="button" class="min-h-8 min-w-[4.25rem] rounded-md px-2.5 any-pointer-coarse:min-h-11 text-sm text-muted-foreground hover:text-fg" onclick={copy}>
        {feedback === 'Copied' ? 'Copied' : 'Copy'}
      </button>
      {#if onclose}
        <button type="button" class="min-h-8 rounded-md px-2.5 any-pointer-coarse:min-h-11 text-sm text-muted-foreground hover:text-fg" onclick={onclose}>
          Hide
        </button>
      {/if}
    </div>
  </div>
  <div role="status" class={feedback && feedback !== 'Copied' ? 'px-4 pt-3 text-sm text-fg' : 'sr-only'}>{feedback}</div>
  {#key code}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable source code) -->
    <pre tabindex="0" role="group" aria-label={lang === 'svelte' ? 'Svelte code' : 'React code'}
    class="max-h-[min(24rem,var(--ui-height,100vh)*0.6)] max-w-full overflow-auto overscroll-contain p-4 font-mono text-[13px] leading-6 text-fg focus-visible:-outline-offset-2"><code>{code}</code></pre>
  {/key}
</div>
