// About section tests.
//
// Copy here is drawn only from what is already on the site or confirmed.
// The test guards the name story and the four "How I work" points, and
// the call to action that sends visitors to the scoping form.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AboutSection from './AboutSection.vue'
import { createTestRouter } from '../test/router.js'

describe('AboutSection', () => {
  it('introduces the solo principal', async () => {
    const router = createTestRouter('/about')
    await router.isReady()
    const wrapper = mount(AboutSection, { global: { plugins: [router] } })
    expect(wrapper.find('h1').text()).toBe('One principal. The work, owned end to end.')
    expect(wrapper.find('.about-intro').text()).toContain('solo principal engineer')
  })

  it('tells the Eigen name story', async () => {
    const router = createTestRouter('/about')
    await router.isReady()
    const wrapper = mount(AboutSection, { global: { plugins: [router] } })
    expect(wrapper.find('.about-body').text()).toContain('eigenvector')
  })

  it('lists the four "How I work" points', async () => {
    const router = createTestRouter('/about')
    await router.isReady()
    const wrapper = mount(AboutSection, { global: { plugins: [router] } })
    const items = wrapper.findAll('.about-list li').map((li) => li.text())
    expect(items).toEqual([
      'AI systems that do the work, not demos that describe it.',
      'One senior engineer, fully accountable, from first call to production handover.',
      'Your code, your cloud.',
      'Never used for training.',
    ])
  })

  it('links to the scoping form', async () => {
    const router = createTestRouter('/about')
    await router.isReady()
    const wrapper = mount(AboutSection, { global: { plugins: [router] } })
    expect(wrapper.find('.about-cta-link').text()).toContain('Scope a project')
  })
})
