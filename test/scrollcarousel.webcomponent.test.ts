/* global jest, expect, test, describe, beforeEach, afterEach */
import '@testing-library/jest-dom'
import { type IAbstractElement } from '@enhanced-dom/dom'

import { ScrollcarouselWebComponent, ScrollOrientations } from '../src/scrollcarousel.webcomponent'

ScrollcarouselWebComponent.register()

describe('scrollcarousel webcomponent', () => {
  let el: ScrollcarouselWebComponent

  beforeEach(() => {
    el = document.createElement(ScrollcarouselWebComponent.tag) as ScrollcarouselWebComponent
    document.body.appendChild(el)
  })

  afterEach(() => {
    if (el.isConnected) document.body.removeChild(el)
  })

  describe('static properties', () => {
    test('tag', () => expect(ScrollcarouselWebComponent.tag).toBe('enhanced-dom-scrollcarousel'))
    test('orientations alias', () => expect(ScrollcarouselWebComponent.orientations).toBe(ScrollOrientations))
    test('sectionIdentifiers', () => {
      expect(ScrollcarouselWebComponent.sectionIdentifiers).toEqual({
        WRAPPER: 'wrapper',
        SCROLL_CONTAINER: 'scrollContainer',
        BACWARD_SCROLL: 'backwardScroll',
        FORWARD_SCROLL: 'forwardScroll',
      })
    })
    test('observedAttributes', () => {
      expect(ScrollcarouselWebComponent.observedAttributes).toEqual(['orientation', 'delegated'])
    })
    test('register is idempotent', () => {
      ScrollcarouselWebComponent.register()
      expect(window.customElements.get(ScrollcarouselWebComponent.tag)).toBe(ScrollcarouselWebComponent)
    })
  })

  describe('orientation', () => {
    test('defaults to horizontal', () => expect(el.orientation).toBe(ScrollOrientations.HORIZONTAL))

    test('setter stores value', () => {
      el.orientation = ScrollOrientations.VERTICAL
      expect(el.orientation).toBe(ScrollOrientations.VERTICAL)
    })

    test('setAttribute routes through attributeChangedCallback', () => {
      el.setAttribute('orientation', 'vertical')
      expect(el.orientation).toBe(ScrollOrientations.VERTICAL)
    })

    test('attributeChangedCallback is no-op when value unchanged', () => {
      el.setAttribute('orientation', 'horizontal')
      el.setAttribute('orientation', 'horizontal')
      expect(el.orientation).toBe(ScrollOrientations.HORIZONTAL)
    })
  })

  describe('delegated', () => {
    test('setter stores object', () => {
      el.delegated = { tabIndex: 0 }
      expect(el.delegated).toEqual({ tabIndex: 0 })
    })

    test('setter parses JSON string', () => {
      el.delegated = '{"class":"bar"}' as unknown as Record<string, string>
      expect(el.delegated).toEqual({ class: 'bar' })
    })

    test('setAttribute routes delegated as JSON string', () => {
      el.setAttribute('delegated', '{"role":"presentation"}')
      expect(el.delegated).toEqual({ role: 'presentation' })
    })
  })

  describe('render', () => {
    test('is debounced (exposes cancel)', () => {
      expect(typeof el.render.cancel).toBe('function')
    })

    test('disconnectedCallback cancels pending render', () => {
      const spy = jest.spyOn(el.render, 'cancel')
      document.body.removeChild(el)
      expect(spy).toHaveBeenCalled()
    })
  })

  describe('connectedCallback', () => {
    test('sets exportparts to the joined section identifiers', () => {
      expect(el.getAttribute('exportparts')).toBe('wrapper, scrollContainer, backwardScroll, forwardScroll')
    })
  })

  describe('template', () => {
    test('returns style node and wrapper div', () => {
      const result = ScrollcarouselWebComponent.template({ orientation: ScrollOrientations.HORIZONTAL })
      expect(result).toHaveLength(2)
      expect(result[0]!.tag).toBe('style')
      expect(result[1]!.tag).toBe('div')
    })

    test('wrapper carries the WRAPPER part and aria-orientation', () => {
      const [, wrapper] = ScrollcarouselWebComponent.template({ orientation: ScrollOrientations.VERTICAL }) as IAbstractElement[]
      expect(wrapper!.attributes!.part).toBe(ScrollcarouselWebComponent.sectionIdentifiers.WRAPPER)
      expect(wrapper!.attributes!['aria-orientation']).toBe(ScrollOrientations.VERTICAL)
    })

    test('wrapper has a backward button, a scroll container and a forward button', () => {
      const [, wrapper] = ScrollcarouselWebComponent.template({ orientation: ScrollOrientations.HORIZONTAL }) as IAbstractElement[]
      const [backward, container, forward] = wrapper!.children as IAbstractElement[]
      expect(backward!.tag).toBe('button')
      expect(backward!.attributes!.part).toBe(ScrollcarouselWebComponent.sectionIdentifiers.BACWARD_SCROLL)
      expect(container!.tag).toBe('div')
      expect(container!.attributes!.part).toBe(ScrollcarouselWebComponent.sectionIdentifiers.SCROLL_CONTAINER)
      expect(forward!.tag).toBe('button')
      expect(forward!.attributes!.part).toBe(ScrollcarouselWebComponent.sectionIdentifiers.FORWARD_SCROLL)
    })

    test('backward and forward buttons each expose a named slot', () => {
      const [, wrapper] = ScrollcarouselWebComponent.template({ orientation: ScrollOrientations.HORIZONTAL }) as IAbstractElement[]
      const [backward, , forward] = wrapper!.children as IAbstractElement[]
      const [backwardSlot] = backward!.children as IAbstractElement[]
      const [forwardSlot] = forward!.children as IAbstractElement[]
      expect(backwardSlot!.attributes!.name).toBe(ScrollcarouselWebComponent.sectionIdentifiers.BACWARD_SCROLL)
      expect(forwardSlot!.attributes!.name).toBe(ScrollcarouselWebComponent.sectionIdentifiers.FORWARD_SCROLL)
    })

    test('delegated attributes spread onto the wrapper', () => {
      const [, wrapper] = ScrollcarouselWebComponent.template({
        orientation: ScrollOrientations.HORIZONTAL,
        delegated: { 'data-foo': 'bar' },
      }) as IAbstractElement[]
      expect(wrapper!.attributes!['data-foo']).toBe('bar')
    })
  })
})
