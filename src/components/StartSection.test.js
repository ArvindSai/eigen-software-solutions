// Start section tests — the scoping form.
//
// This is the most interactive part of the site, so the tests walk the
// whole flow the way a visitor would: blocked by validation on empty
// fields, through all three steps, to the "Scope received." confirmation.
// The form sends nowhere (no backend yet) — submitting only shows the
// confirmation state, and that is what the last test checks.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import StartSection from './StartSection.vue'

// Fill step 1 and step 2 with valid answers so the test lands on step 3.
async function reachStep3(wrapper) {
  await wrapper.find('#scope-project').setValue('Support triage agent')
  await wrapper.find('#scope-problem').setValue('Tickets pile up overnight.')
  await wrapper.find('.form-actions .btn-primary').trigger('click')
  await wrapper.find('.form-actions .btn-primary').trigger('click')
}

describe('StartSection', () => {
  it('labels the section 06 // Start and headlines scoping', () => {
    const wrapper = mount(StartSection)
    expect(wrapper.find('.section-label').text()).toBe('06 // Start')
    expect(wrapper.find('h2').text()).toBe('Scope your project.')
  })

  it('lists the three outcomes and the booking link', () => {
    const wrapper = mount(StartSection)
    // Each line starts with its number badge (1/2/3) from the template.
    const outcomes = wrapper.findAll('.outcomes li').map((li) => li.text())
    expect(outcomes).toEqual([
      '1 Written reply with a recommended approach',
      '2 Optional 30-min scoping call',
      '3 Proposal with scope & timeline',
    ])
    expect(wrapper.find('.book-call a').attributes('href')).toBe('https://cal.com')
  })

  it('shows the three steps, starting on Scope', () => {
    const wrapper = mount(StartSection)
    const steps = wrapper.findAll('.stepper li').map((li) => li.text())
    expect(steps).toEqual(['01 Scope', '02 Constraints', '03 Contact'])
    expect(wrapper.find('.stepper li.active').text()).toContain('Scope')
  })

  it('blocks Continue on step 1 until project and problem are filled', async () => {
    const wrapper = mount(StartSection)
    await wrapper.find('.form-actions .btn-primary').trigger('click')
    expect(wrapper.text()).toContain('Tell us what you are building.')
    expect(wrapper.text()).toContain('A few sentences on the problem.')
    // Still on step 1: the Scope step is still the active one.
    expect(wrapper.find('.stepper li.active').text()).toContain('Scope')
  })

  it('advances through the steps and shows the confirmation on submit', async () => {
    const wrapper = mount(StartSection)
    await reachStep3(wrapper)
    expect(wrapper.find('.stepper li.active').text()).toContain('Contact')

    // An invalid email blocks the submit. Submit via the form: jsdom does
    // not fire a form submit from clicking a submit button, so clicking
    // the button here would silently do nothing.
    await wrapper.find('#contact-name').setValue('Arvind')
    await wrapper.find('#contact-email').setValue('not-an-email')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('A valid work email is required.')

    // A valid email submits and shows the confirmation.
    await wrapper.find('#contact-email').setValue('arvind@example.com')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.find('.confirmation-title').text()).toBe('Scope received.')
    expect(wrapper.find('.confirmation-body').text()).toContain('Arvind')
  })

  it('"Start a new scope" resets the form to step 1', async () => {
    const wrapper = mount(StartSection)
    await reachStep3(wrapper)
    await wrapper.find('#contact-name').setValue('Arvind')
    await wrapper.find('#contact-email').setValue('arvind@example.com')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.find('.confirmation-title').exists()).toBe(true)

    await wrapper.find('.confirmation .btn-ghost').trigger('click')
    expect(wrapper.find('.confirmation-title').exists()).toBe(false)
    expect(wrapper.find('.stepper li.active').text()).toContain('Scope')
    expect(wrapper.find('#scope-project').element.value).toBe('')
  })
})
