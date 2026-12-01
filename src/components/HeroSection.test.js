// Hero section tests.
//
// What we are checking: the first thing a visitor sees — the headline,
// the two calls to action, and the four facts. If any of these change,
// the test name says exactly what broke.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HeroSection from './HeroSection.vue'

describe('HeroSection', () => {
  const wrapper = mount(HeroSection)

  it('shows the headline about systems that do the work', () => {
    expect(wrapper.find('h1').text()).toContain('AI systems that do the work')
  })

  it('shows the Q1 2027 build-slot status', () => {
    expect(wrapper.text()).toContain('Accepting new engagements / Q1 2027 build slots')
  })

  it('links "Start a project" to the Start section', () => {
    const link = wrapper.find('.cta-primary')
    expect(link.text()).toBe('Start a project')
    expect(link.attributes('href')).toBe('#start')
  })

  it('links "See the case studies" to the case-study section', () => {
    // Renamed from "See the proof" when Proof became Case studies (PR #13/#14).
    const link = wrapper.find('.cta-secondary')
    expect(link.text()).toBe('See the case studies')
    expect(link.attributes('href')).toBe('#proof')
  })

  it('lists the four hero facts', () => {
    const facts = wrapper.findAll('.fact dd').map((dd) => dd.text())
    expect(facts).toEqual(['Direct, 1:1', '~2 weeks', 'Never trained on', 'Your code, your cloud'])
  })
})
