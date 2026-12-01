// Model section tests.
//
// Two things live here: the solo-principal comparison table, and the
// "How your data is handled." block (PR #15). The data-handling bullets
// are promises about practice, not certifications — they are tested
// word-for-word so a careless edit cannot invent a compliance claim.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ModelSection from './ModelSection.vue'

describe('ModelSection', () => {
  const wrapper = mount(ModelSection)

  it('labels the section 04 // Model', () => {
    expect(wrapper.find('.section-label').text()).toBe('04 // Model')
  })

  it('headlines the solo principal advantage', () => {
    expect(wrapper.find('h2').text()).toBe('The solo principal advantage.')
  })

  it('compares Eigen with a typical agency in four rows', () => {
    const rows = wrapper.findAll('tbody tr')
    expect(rows).toHaveLength(4)
    const cells = rows.map((row) => row.findAll('th, td').map((c) => c.text()))
    expect(cells).toEqual([
      ['Who writes your code', 'The principal', 'Rotating juniors'],
      ['Time to first working build', 'Days', 'Weeks'],
      ['Context loss between people', 'None', 'Every hand-off'],
      ['You own code & infra', 'Always', 'Sometimes'],
    ])
  })

  it('shows the "How your data is handled." block', () => {
    expect(wrapper.find('.data-handling-title').text()).toBe('How your data is handled.')
  })

  it('lists the six data-handling practices, with no compliance claim', () => {
    const items = wrapper.findAll('.data-handling-list li').map((li) => li.text())
    expect(items).toEqual([
      'Your data stays in your systems — your cloud, your keys.',
      'Never used to train models.',
      'Least-privilege access — only what the work needs.',
      'Secrets in a vault; sensitive fields masked; access restricted.',
      'This site collects nothing — no cookies or tracking yet. A cookie notice goes up if that changes.',
      'NDA by default.',
    ])
    // Guardrail: the block must never claim a certification it does not have.
    expect(wrapper.find('.data-handling').text()).not.toMatch(/HIPAA|PCI DSS|SOC 2|ISO 27001|compliant|certified/i)
  })
})
