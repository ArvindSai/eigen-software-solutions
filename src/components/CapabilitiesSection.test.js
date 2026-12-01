// Capabilities section tests.
//
// The heading is the site's one-sentence answer to "what do you do?"
// (reframed in PR #13), so it is tested word-for-word. The card titles
// are tested too; the bodies are checked for their key idea, not the
// exact wording, so copy can be polished without breaking tests.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CapabilitiesSection from './CapabilitiesSection.vue'

describe('CapabilitiesSection', () => {
  const wrapper = mount(CapabilitiesSection)

  it('labels the section 01 // Capabilities', () => {
    expect(wrapper.find('.section-label').text()).toBe('01 // Capabilities')
  })

  it('headlines the four ways AI improves a business', () => {
    expect(wrapper.find('h2').text()).toBe('Four ways I use AI to improve your business.')
  })

  it('says the work is real software, not demos', () => {
    expect(wrapper.find('.capabilities-intro').text()).toContain('not demos')
  })

  it('renders four cards with the plain-English titles', () => {
    const titles = wrapper.findAll('.capability-title').map((h3) => h3.text())
    expect(titles).toEqual([
      'Agents that do the work',
      'AI wired into your tools',
      'Answers from your own documents',
      'Products, prototype to production',
    ])
  })

  it('explains each card with a concrete example', () => {
    const bodies = wrapper.findAll('.capability-body').map((p) => p.text())
    expect(bodies[0]).toContain('triaging customer messages')
    expect(bodies[1]).toContain('CRM')
    expect(bodies[2]).toContain('cited answer in seconds')
    expect(bodies[3]).toContain('first prototype to production handover')
  })
})
