// Site header tests.
//
// The header has the two interactive controls that broke before: the
// theme toggle (PR #15) and the mobile menu (the hotfix after it looked
// right in the bundle but would not open on a phone). Both are tested by
// actually clicking them, not by reading the markup.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteHeader from './SiteHeader.vue'
import { createTestRouter } from '../test/router.js'

async function mountHeader() {
  const router = createTestRouter('/')
  await router.isReady()
  const wrapper = mount(SiteHeader, { global: { plugins: [router] } })
  return wrapper
}

beforeEach(() => {
  // Each test starts from a clean theme state.
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

afterEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

describe('SiteHeader', () => {
  it('shows the Eigen brand and the main nav links', async () => {
    const wrapper = await mountHeader()
    expect(wrapper.find('.brand').text()).toContain('Eigen')
    const links = wrapper.findAll('.site-nav a').map((a) => a.text())
    expect(links).toEqual([
      'Capabilities',
      'Case studies',
      'Model',
      'Writing',
      'About',
      'Start a project',
    ])
  })

  it('starts in dark mode when no theme is saved', async () => {
    const wrapper = await mountHeader()
    const toggle = wrapper.find('.theme-toggle')
    expect(toggle.text()).toContain('Light')
    expect(toggle.attributes('aria-label')).toBe('Switch to light mode')
  })

  it('toggles to light mode, saves the choice, and toggles back', async () => {
    const wrapper = await mountHeader()
    const toggle = wrapper.find('.theme-toggle')

    await toggle.trigger('click')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(localStorage.getItem('eigen-theme')).toBe('light')
    expect(toggle.text()).toContain('Dark')
    expect(toggle.attributes('aria-label')).toBe('Switch to dark mode')

    await toggle.trigger('click')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(localStorage.getItem('eigen-theme')).toBe('dark')
    expect(toggle.text()).toContain('Light')
  })

  it('reads a saved light theme on load', async () => {
    document.documentElement.setAttribute('data-theme', 'light')
    const wrapper = await mountHeader()
    expect(wrapper.find('.theme-toggle').text()).toContain('Dark')
  })

  it('opens and closes the mobile menu', async () => {
    const wrapper = await mountHeader()
    const menuButton = wrapper.find('.menu-button')
    const mobileNav = wrapper.find('#mobile-nav')

    // Closed to start: v-show sets an inline display:none on the panel.
    // (isVisible() is not used here — it always returns true in jsdom,
    // which has no layout; the inline style is the honest check.)
    expect(menuButton.attributes('aria-expanded')).toBe('false')
    expect(mobileNav.element.style.display).toBe('none')

    await menuButton.trigger('click')
    expect(menuButton.attributes('aria-expanded')).toBe('true')
    expect(mobileNav.element.style.display).toBe('')
    expect(mobileNav.findAll('a').map((a) => a.text())).toContain('Case studies')

    await menuButton.trigger('click')
    expect(menuButton.attributes('aria-expanded')).toBe('false')
    expect(mobileNav.element.style.display).toBe('none')
  })
})
