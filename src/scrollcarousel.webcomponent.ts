import { WebcomponentRenderer, type IRenderingEngine } from '@enhanced-dom/webcomponent'
import { STYLESHEET_ATTRIBUTE_NAME } from '@enhanced-dom/css'
import { EventListenerTracker, type IAbstractNode } from '@enhanced-dom/dom'
import classNames from 'classnames'
import { debounce } from 'lodash-es'

import * as styles from './scrollcarousel.webcomponent.pcss'
import { Parts } from './scrollcarousel.selectors'

export enum ScrollOrientations {
  VERTICAL = 'vertical',
  HORIZONTAL = 'horizontal',
}

export interface ScrollcarouselWebComponentAttributes {
  orientation: ScrollOrientations
  delegated?: Record<string, string | number | boolean>
}

export class ScrollcarouselWebComponent extends HTMLElement {
  static get observedAttributes() {
    return ['orientation', 'delegated']
  }

  static cssVariables = {
    controlsBackgroundColor: styles.variablesScrollcarouselControlsBackgroundColor,
    controlsBackgroundHighlightedColor: styles.variablesScrollcarouselControlsBackgroundHighlightColor,
    controlsPadding: styles.variablesScrollcarouselControlsPadding,
    controlsMode: styles.variablesScrollcarouselControlsMode,
    controlsShadowSize: styles.variablesScrollcarouselControlsShadowSize,
    elementsGap: styles.variablesScrollcarouselElementsGap,
  }

  static sectionIdentifiers = Parts

  static orientations = ScrollOrientations

  static tag = 'enhanced-dom-scrollcarousel'
  static register = () => {
    if (!window.customElements.get(ScrollcarouselWebComponent.tag)) {
      window.customElements.define(ScrollcarouselWebComponent.tag, ScrollcarouselWebComponent)
    }
  }

  static template = ({ orientation, delegated = {}, ...rest }: Record<string, any> = {}): IAbstractNode[] => {
    return [
      {
        tag: 'style',
        attributes: {
          [STYLESHEET_ATTRIBUTE_NAME]: ScrollcarouselWebComponent.tag,
        },
        children: [{ content: styles.css }],
        ignoreChildren: true,
      },
      {
        tag: 'div',
        attributes: {
          ...rest,
          ...delegated,

          'aria-orientation': orientation,
          class: classNames(styles.scrollcarousel, rest.class),
          part: ScrollcarouselWebComponent.sectionIdentifiers.WRAPPER,
        },
        children: [
          {
            tag: 'button',
            // eslint-disable-next-line @typescript-eslint/naming-convention
            _key: 'previousButton',
            attributes: {
              class: styles.controlBackward,
              part: ScrollcarouselWebComponent.sectionIdentifiers.BACWARD_SCROLL,
            },
            children: [
              {
                tag: 'slot',
                attributes: {
                  name: ScrollcarouselWebComponent.sectionIdentifiers.BACWARD_SCROLL,
                },
              },
            ],
          },
          {
            tag: 'div',
            attributes: {
              class: styles.main,
              part: ScrollcarouselWebComponent.sectionIdentifiers.SCROLL_CONTAINER,
            },
            children: [
              {
                tag: 'slot',
              },
            ],
          },
          {
            tag: 'button',
            // eslint-disable-next-line @typescript-eslint/naming-convention
            _key: 'nextButton',
            attributes: {
              class: styles.controlForward,
              part: ScrollcarouselWebComponent.sectionIdentifiers.FORWARD_SCROLL,
            },
            children: [
              {
                tag: 'slot',
                attributes: {
                  name: ScrollcarouselWebComponent.sectionIdentifiers.FORWARD_SCROLL,
                },
              },
            ],
          },
        ],
      },
    ]
  }
  static renderer: IRenderingEngine = new WebcomponentRenderer(
    '@enhanced-dom/ScrollcarouselWebComponent',
    ScrollcarouselWebComponent.template,
  )
  private _attributes: Record<string, any> = { orientation: ScrollOrientations.HORIZONTAL }
  private _eventListenerTracker = new EventListenerTracker()
  private _preRendered = false

  constructor() {
    super()
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' })
    } else {
      this._preRendered = true
    }
  }

  private _removeEventListeners() {
    this._eventListenerTracker.unregister({ nodeLocator: this._findBackwardControl })
    this._eventListenerTracker.unregister({ nodeLocator: this._findForwardControl })
    this._eventListenerTracker.unregister({ nodeLocator: this._findScrollContainer })
  }

  private _addEventListeners = (activate?: boolean) => {
    this._removeEventListeners()
    this._eventListenerTracker.register({
      hook: (e: Element) => {
        const backwardControlClick = (event: Event) => {
          event.stopPropagation()
          const container = this._findScrollContainer()
          if (container) {
            const slot = container.querySelector('slot')
            const children = slot ? slot.assignedElements() : []
            const containerRect = container.getBoundingClientRect()
            const isVertical = this._attributes.orientation === ScrollOrientations.VERTICAL
            if (isVertical) {
              const prevChild = [...children].reverse().find((child) => containerRect.top - child.getBoundingClientRect().top > 1)
              if (prevChild) {
                const childRect = prevChild.getBoundingClientRect()
                container.scrollTop = container.scrollTop + (childRect.top - containerRect.top)
              }
            } else {
              const prevChild = [...children].reverse().find((child) => containerRect.left - child.getBoundingClientRect().left > 1)
              if (prevChild) {
                const childRect = prevChild.getBoundingClientRect()
                container.scrollLeft = container.scrollLeft + (childRect.left - containerRect.left)
              }
            }
          }
        }
        e.addEventListener('click', backwardControlClick)
        return (e1: Element) => {
          e1.removeEventListener('click', backwardControlClick)
        }
      },
      nodeLocator: this._findBackwardControl,
    })
    this._eventListenerTracker.register({
      hook: (e: Element) => {
        const forwardControlClick = (event: Event) => {
          event.stopPropagation()
          const container = this._findScrollContainer()
          if (container) {
            const slot = container.querySelector('slot')
            const children = slot ? slot.assignedElements() : []
            const containerRect = container.getBoundingClientRect()
            const isVertical = this._attributes.orientation === ScrollOrientations.VERTICAL
            if (isVertical) {
              const nextChild = children.find((child) => child.getBoundingClientRect().top - containerRect.top > 1)
              if (nextChild) {
                const childRect = nextChild.getBoundingClientRect()
                container.scrollTop = container.scrollTop + (childRect.top - containerRect.top)
              }
            } else {
              const nextChild = children.find((child) => child.getBoundingClientRect().left - containerRect.left > 1)
              if (nextChild) {
                const childRect = nextChild.getBoundingClientRect()
                container.scrollLeft = container.scrollLeft + (childRect.left - containerRect.left)
              }
            }
          }
        }
        e.addEventListener('click', forwardControlClick)
        return (e1: Element) => {
          e1.removeEventListener('click', forwardControlClick)
        }
      },
      nodeLocator: this._findForwardControl,
    })
    this._eventListenerTracker.register({
      hook: (e: Element) => {
        e.addEventListener('scroll', this._syncControlStates)
        return (e1: Element) => {
          e1.removeEventListener('scroll', this._syncControlStates)
        }
      },
      nodeLocator: this._findScrollContainer,
    })
    if (activate) {
      this._eventListenerTracker.refreshSubscriptions()
    }
  }

  private _findScrollContainer = (): Element =>
    this.shadowRoot?.querySelector(`*::part(${ScrollcarouselWebComponent.sectionIdentifiers.SCROLL_CONTAINER})`) as Element

  private _findBackwardControl = (): Element =>
    this.shadowRoot?.querySelector(`*::part(${ScrollcarouselWebComponent.sectionIdentifiers.BACWARD_SCROLL})`) as Element

  private _findForwardControl = (): Element =>
    this.shadowRoot?.querySelector(`*::part(${ScrollcarouselWebComponent.sectionIdentifiers.FORWARD_SCROLL})`) as Element

  private _syncControlStates = () => {
    const container = this._findScrollContainer()
    if (!container) {
      return
    }
    const backwardControl = this._findBackwardControl() as HTMLButtonElement | null
    const forwardControl = this._findForwardControl() as HTMLButtonElement | null
    const isVertical = this._attributes.orientation === ScrollOrientations.VERTICAL
    if (backwardControl) {
      backwardControl.disabled = isVertical ? container.scrollTop <= 0 : container.scrollLeft <= 0
    }
    if (forwardControl) {
      forwardControl.disabled = isVertical
        ? Math.ceil(container.scrollTop + container.clientHeight) >= container.scrollHeight
        : Math.ceil(container.scrollLeft + container.clientWidth) >= container.scrollWidth
    }
  }

  render = debounce(
    () => {
      if (!this.shadowRoot) {
        return
      }
      ScrollcarouselWebComponent.renderer.render(this.shadowRoot, this._attributes)
      this._eventListenerTracker.refreshSubscriptions()
      this._syncControlStates()
    },
    10,
    { leading: false, trailing: true },
  )

  connectedCallback() {
    // exportparts only has meaning on a shadow host, so it can't live on the wrapper with the rest
    // of the rendered attributes - but its value is fully static, so it's set once here and never revisited.
    // (Attribute mutations aren't allowed from the constructor, per the custom elements spec.)
    this.setAttribute('exportparts', Object.values(ScrollcarouselWebComponent.sectionIdentifiers).join(', '))
    this._addEventListeners()
    if (!this._preRendered) {
      this.render()
    } else {
      this._eventListenerTracker.refreshSubscriptions()
      this._syncControlStates()
    }
  }

  disconnectedCallback() {
    this.render.cancel()
    this._removeEventListeners()
  }

  get value(): number {
    const container = this._findScrollContainer()
    return this._attributes.orientation === ScrollOrientations.VERTICAL ? (container?.scrollTop ?? 0) : (container?.scrollLeft ?? 0)
  }

  set value(newValue: number | string) {
    const numericScrollValue = typeof newValue === 'string' ? parseInt(newValue) : newValue
    const container = this._findScrollContainer()
    if (!container) {
      return
    }
    if (this._attributes.orientation === ScrollOrientations.VERTICAL) {
      container.scrollTop = numericScrollValue
    } else {
      container.scrollLeft = numericScrollValue
    }
    this._syncControlStates()
  }

  get orientation(): ScrollOrientations {
    return this._attributes.orientation
  }
  set orientation(o: ScrollOrientations) {
    this._attributes.orientation = o
    this.render()
  }

  get delegated() {
    return this._attributes.delegated
  }
  set delegated(d: string | Record<string, string | number | boolean>) {
    if (typeof d === 'string') {
      this._attributes.delegated = JSON.parse(d)
    } else {
      this._attributes.delegated = d
    }
    this.render()
  }

  attributeChangedCallback(name: string, oldVal: string, newVal: string) {
    if (oldVal !== newVal) {
      switch (name) {
        case 'value':
          this.value = newVal
          break
        case 'orientation':
          this.orientation = newVal as ScrollOrientations
          break
        case 'delegated':
          this.delegated = newVal
          break
      }
    }
  }
}
