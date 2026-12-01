// Case studies section tests (the file is still called ProofSection
// because the component was renamed from Proof to Case studies in PR #13
// without renaming the file).
//
// The metrics are the proof of the work, so every number is tested
// exactly — a typo in a metric is a credibility problem, not a typo.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProofSection from './ProofSection.vue'

const EXPECTED_CASES = [
  {
    tag: 'case_01 / Fintech · Series B',
    title: 'Support triage agent',
    metrics: [
      ['62%', 'tickets auto-drafted'],
      ['4.1h → 38m', 'median first response'],
      ['0', 'unreviewed regulatory replies'],
    ],
  },
  {
    tag: 'case_02 / Logistics · Mid-market',
    title: 'Accounts-payable reconciliation',
    metrics: [
      ['1,900+', 'invoices / month processed'],
      ['~120h', 'manual work saved monthly'],
      ['99.2%', 'field extraction accuracy'],
    ],
  },
  {
    tag: 'case_03 / B2B SaaS · Enterprise',
    title: 'Internal knowledge engine',
    metrics: [
      ['0.93', 'recall@5 on golden set'],
      ['<1.2s', 'p95 answer latency'],
      ['3 wks', 'kickoff to production'],
    ],
  },
]

describe('ProofSection (Case studies)', () => {
  const wrapper = mount(ProofSection)

  it('labels the section 03 // Case studies', () => {
    expect(wrapper.find('.section-label').text()).toBe('03 // Case studies')
  })

  it('is headed "Case studies"', () => {
    expect(wrapper.find('h2').text()).toBe('Case studies')
  })

  it('says the work shipped and was measured, with the NDA note', () => {
    const intro = wrapper.find('.proof-intro').text()
    expect(intro).toContain('Work that shipped, measured.')
    expect(intro).toContain('Client names withheld under NDA')
  })

  it('renders three cases in one row', () => {
    expect(wrapper.findAll('.case')).toHaveLength(3)
  })

  it.each(EXPECTED_CASES)('renders $title with its tag and body', (expected) => {
    const cards = wrapper.findAll('.case')
    const card = cards.find((c) => c.find('.case-title').text() === expected.title)
    expect(card).toBeDefined()
    expect(card.find('.case-tag').text()).toBe(expected.tag)
    expect(card.find('.case-body').text().length).toBeGreaterThan(0)
  })

  it.each(EXPECTED_CASES)('shows the exact metrics for $title', (expected) => {
    const cards = wrapper.findAll('.case')
    const card = cards.find((c) => c.find('.case-title').text() === expected.title)
    const metrics = card.findAll('.metric').map((m) => [
      m.find('.metric-value').text(),
      m.find('.metric-label').text(),
    ])
    expect(metrics).toEqual(expected.metrics)
  })
})
