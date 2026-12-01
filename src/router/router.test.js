// Router tests.
//
// The router is the site's map: clean URLs in history mode, one page per
// route, and a real 404 page for anything unknown. These tests resolve
// every route and check it lands on the right component — if a path is
// renamed in the router but not in the nav (or the other way round),
// this is where it shows up.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import router from './index.js'

describe('router', () => {
  it.each([
    ['/', 'home'],
    ['/writing', 'writing'],
    ['/writing/tool-calling-contracts', 'note'],
    ['/about', 'about'],
  ])('resolves %s to the %s route', (path, name) => {
    const resolved = router.resolve(path)
    expect(resolved.name).toBe(name)
  })

  it('passes the note slug through as a route param', () => {
    const resolved = router.resolve('/writing/write-the-evals-before-you-tune-retrieval')
    expect(resolved.name).toBe('note')
    expect(resolved.params.slug).toBe('write-the-evals-before-you-tune-retrieval')
  })

  it('sends unknown paths to the 404 route', () => {
    const resolved = router.resolve('/this-page-does-not-exist')
    expect(resolved.name).toBe('not-found')
  })

  it('is configured with the GitHub Pages base', () => {
    // The router reads its base from import.meta.env.BASE_URL, which
    // vite.config.js sets to the Pages project path — but BASE_URL is
    // empty under Vitest, so the router's own base cannot be asserted
    // here. Guard the config file that produces it instead: if the site
    // ever moves to a custom domain, this is the line that changes
    // (and the router base follows it).
    // Vitest runs with the project root as the working directory.
    const viteConfig = readFileSync(join(process.cwd(), 'vite.config.js'), 'utf-8')
    expect(viteConfig).toContain("base: '/eigen-software-solutions/'")
  })
})
