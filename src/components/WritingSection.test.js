// Writing section tests.
//
// The three notes come from src/data/notes.js, shared with the single-note
// pages. The test reads the same data, so adding a fourth note updates
// the card count here — and this test will say so, on purpose.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import WritingSection from './WritingSection.vue'
import { NOTES } from '../data/notes.js'
import { createTestRouter } from '../test/router.js'

describe('WritingSection', () => {
  it('headlines the engineering notes', async () => {
    const router = createTestRouter('/writing')
    await router.isReady()
    const wrapper = mount(WritingSection, { global: { plugins: [router] } })
    expect(wrapper.find('h1').text()).toBe('Engineering notes & product walkthroughs.')
    expect(wrapper.find('.writing-intro').text()).toContain('How production AI systems are actually built')
  })

  it('renders one card per note, with its date, type and title', async () => {
    const router = createTestRouter('/writing')
    await router.isReady()
    const wrapper = mount(WritingSection, { global: { plugins: [router] } })
    const cards = wrapper.findAll('.note-card')
    expect(cards).toHaveLength(NOTES.length)
    for (const note of NOTES) {
      const card = cards.find((c) => c.find('.note-title').text() === note.title)
      expect(card).toBeDefined()
      expect(card.text()).toContain(note.date)
      expect(card.text()).toContain(note.type)
      expect(card.text()).toContain(`${note.minutes} min`)
    }
  })

  it('links each card to its own note page', async () => {
    const router = createTestRouter('/writing')
    await router.isReady()
    const wrapper = mount(WritingSection, { global: { plugins: [router] } })
    const hrefs = wrapper.findAll('.note-link').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(NOTES.map((note) => `/writing/${note.slug}`))
  })
})
