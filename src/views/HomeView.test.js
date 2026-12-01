// Home page tests.
//
// Home is the composition of the five landing-page sections, in order:
// Hero, Capabilities, Case studies, Model, Start. Writing and About live
// on their own pages, so they must NOT appear here.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeView from './HomeView.vue'
import { createTestRouter } from '../test/router.js'

describe('HomeView', () => {
  it('renders the five home sections in order', async () => {
    const router = createTestRouter('/')
    await router.isReady()
    const wrapper = mount(HomeView, { global: { plugins: [router] } })
    const sections = wrapper.findAll('section').map((s) => s.attributes('id'))
    expect(sections).toEqual(['hero', 'capabilities', 'proof', 'model', 'start'])
  })

  it('shows the hero headline, the Capabilities heading and the case studies', async () => {
    const router = createTestRouter('/')
    await router.isReady()
    const wrapper = mount(HomeView, { global: { plugins: [router] } })
    expect(wrapper.text()).toContain('AI systems that do the work')
    expect(wrapper.text()).toContain('Four ways I use AI to improve your business.')
    expect(wrapper.findAll('.case')).toHaveLength(3)
    expect(wrapper.text()).toContain('How your data is handled.')
  })

  it('does not render the Writing or About pages inline', async () => {
    const router = createTestRouter('/')
    await router.isReady()
    const wrapper = mount(HomeView, { global: { plugins: [router] } })
    expect(wrapper.text()).not.toContain('Engineering notes & product walkthroughs.')
    expect(wrapper.text()).not.toContain('One principal. The work, owned end to end.')
  })
})
