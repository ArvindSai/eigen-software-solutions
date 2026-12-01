// 404 page tests — the page unknown routes land on.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import NotFoundView from './NotFoundView.vue'
import { createTestRouter } from '../test/router.js'

describe('NotFoundView', () => {
  it('says the page was not found and links home', async () => {
    const router = createTestRouter('/no-such-page')
    await router.isReady()
    const wrapper = mount(NotFoundView, { global: { plugins: [router] } })
    expect(wrapper.find('.section-label').text()).toBe('404')
    expect(wrapper.find('h1').text()).toBe('Page not found.')
    expect(wrapper.find('.not-found-link').text()).toContain('Back to the home page')
  })
})
