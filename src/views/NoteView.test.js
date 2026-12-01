// Single-note page tests.
//
// A note page shows the note's title and text, a breadcrumb back to
// Writing, and links to the other notes. An unknown slug is not a blank
// page — it renders the 404 view instead.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import NoteView from './NoteView.vue'
import { NOTES } from '../data/notes.js'
import { createTestRouter } from '../test/router.js'

async function mountNote(slug) {
  const router = createTestRouter(`/writing/${slug}`)
  await router.isReady()
  return mount(NoteView, { global: { plugins: [router] } })
}

describe('NoteView', () => {
  it('renders the note title, date and body', async () => {
    const note = NOTES[0]
    const wrapper = await mountNote(note.slug)
    expect(wrapper.find('h1').text()).toBe(note.title)
    expect(wrapper.text()).toContain(note.date)
    expect(wrapper.find('.note-body').text()).toBe(note.description)
  })

  it('shows the Home / Writing / title breadcrumb', async () => {
    const note = NOTES[0]
    const wrapper = await mountNote(note.slug)
    const crumbs = wrapper.findAll('.breadcrumb li').map((li) => li.text())
    expect(crumbs).toEqual(['Home', 'Writing', note.title])
  })

  it('links back to all writing and on to the other notes', async () => {
    const note = NOTES[0]
    const wrapper = await mountNote(note.slug)
    expect(wrapper.find('.note-back a').attributes('href')).toBe('/writing')
    const moreHrefs = wrapper
      .findAll('.more-notes-list a')
      .map((a) => a.attributes('href'))
    expect(moreHrefs).toEqual(NOTES.slice(1).map((n) => `/writing/${n.slug}`))
  })

  it('renders the 404 page for an unknown slug', async () => {
    const wrapper = await mountNote('no-such-note')
    expect(wrapper.find('h1').text()).toBe('Page not found.')
  })
})
