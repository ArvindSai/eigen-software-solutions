// Site footer tests — brand line, tagline and copyright.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteFooter from './SiteFooter.vue'

describe('SiteFooter', () => {
  const wrapper = mount(SiteFooter)

  it('names Eigen Software Solutions', () => {
    expect(wrapper.find('.footer-brand').text()).toContain('Eigen Software Solutions')
  })

  it('says the work is end to end, by a single principal engineer', () => {
    expect(wrapper.find('.footer-note').text()).toContain('by a single principal engineer')
  })

  it('shows the copyright line', () => {
    expect(wrapper.find('.footer-copy').text()).toBe('© 2026 Eigen Software Solutions. All rights reserved.')
  })
})
