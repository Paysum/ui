import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { installation } from '../src/lib/installation.ts'

test('copied components include their transitive helpers and packages', () => {
  for (const component of readdirSync('registry/react').filter(name => name.endsWith('.tsx'))) {
    const slug = component.slice(0, -4)
    const { svelte, react } = installation(slug)
    assert.ok(svelte.includes('src/lib/components/' + slug + '.svelte'))
    assert.ok(react.includes('registry/react/' + component))
    for (const copy of [svelte, react]) {
      const files = copy.split('\n').map(line => line.replace(/^# /, '')).filter(line => /\.(svelte|tsx?)$/.test(line))
      const packages = copy.split('\n')[0].split(' ').slice(2)
      for (const file of files) {
        const source = readFileSync(file, 'utf8')
        for (const [, path] of source.matchAll(/\bfrom ['"]([^'"]+)['"]/g)) {
          if (path.startsWith('.')) {
            assert.ok(files.includes(join(dirname(file), path + '.ts')), file + ' needs ' + path)
          } else if (!['svelte', 'svelte/elements', 'react'].includes(path)) {
            assert.ok(packages.some(name => path === name || path.startsWith(name + '/')), file + ' needs ' + path)
          }
        }
      }
    }
  }
})
