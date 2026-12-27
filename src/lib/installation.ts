/** Both the introduction and individual component pages use the same copy list. */
export function installation(slug: string) {
  const files = [slug + '.svelte']
  const packages = ['clsx', 'tailwind-merge']
  if (slug === 'button' || slug === 'badge') {
    files.push(slug + '-variants.ts')
    packages.push('class-variance-authority')
  }
  if (slug === 'button' || slug === 'input') files.push('sizing.ts')
  if (slug === 'stat') packages.push('@lucide/svelte')
  return {
    svelte: [
      'npm install ' + packages.join(' '),
      '',
      '# Copy these files',
      ...files.map((file) => '# src/lib/components/' + file),
      '# src/lib/utils.ts',
    ].join('\n'),
    react: 'registry/react/' + slug + '.tsx' + (slug === 'stat' ? '' : '\nregistry/react/utils.ts'),
  }
}
