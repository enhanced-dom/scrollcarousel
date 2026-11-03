import { WebcomponentRenderer, type IRenderingEngine } from '@enhanced-dom/webcomponent'
import { STYLESHEET_ATTRIBUTE_NAME } from '@enhanced-dom/css'
import { FontawesomeIconRenderer } from '@enhanced-dom/fontawesome'
import { IconWebComponent } from '@enhanced-dom/icon'
import { CheckboxWebComponent } from '@enhanced-dom/checkbox'
import { faCaretRight, faCaretLeft, faCaretUp, faCaretDown } from '@fortawesome/free-solid-svg-icons'
import { debounce } from 'lodash-es'
import classNames from 'classnames'

import { ScrollcarouselWebComponent, ScrollOrientations } from '../src'
import * as styles from './scrollcarousel-demo.webcomponent.pcss'

IconWebComponent.addIconInterpreter('fa5', new FontawesomeIconRenderer())

type ControlsModeType = 'default' | 'floating'
type DemoStateType = { orientation?: ScrollOrientations; controlsMode?: ControlsModeType; fullHero?: boolean }
type DemoTemplateArgsType = DemoStateType & {
  onOrientationChange?: (event: Event) => void
  onControlsModeChange?: (event: Event) => void
  onFullHeroChange?: (event: Event) => void
}

export class ScrollcarouselDemoWebComponent extends HTMLElement {
  static tag = 'enhanced-dom-scrollcarousel-demo'

  static template = ({
    orientation = ScrollOrientations.HORIZONTAL,
    controlsMode = 'default',
    fullHero = false,
    onOrientationChange = () => {},
    onControlsModeChange = () => {},
    onFullHeroChange = () => {},
  }: DemoTemplateArgsType = {}) => {
    const isVertical = orientation === ScrollOrientations.VERTICAL
    return [
      {
        tag: 'style',
        attributes: { [STYLESHEET_ATTRIBUTE_NAME]: ScrollcarouselDemoWebComponent.tag },
        children: [{ content: styles.css }],
      },
      {
        tag: 'div',
        attributes: { class: styles.container },
        children: [
          {
            tag: ScrollcarouselWebComponent.tag,
            attributes: {
              orientation,
              class: classNames(styles.carousel, fullHero && styles.fullHero),
              style: `${ScrollcarouselWebComponent.cssVariables.controlsMode}: ${controlsMode};${
                fullHero ? ` ${ScrollcarouselWebComponent.cssVariables.elementsGap}: 0px;` : ''
              }`,
            },
            children: [
              { tag: 'div', _key: 'tag-1', attributes: { class: styles.tag }, children: [{ content: 'Lalal1' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-2', attributes: { class: styles.tag }, children: [{ content: 'Lalal2' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-3', attributes: { class: styles.tag }, children: [{ content: 'Lalal3' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-4', attributes: { class: styles.tag }, children: [{ content: 'Lalal4' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-5', attributes: { class: styles.tag }, children: [{ content: 'Lalal5' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-6', attributes: { class: styles.tag }, children: [{ content: 'Lalal6' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-7', attributes: { class: styles.tag }, children: [{ content: 'Lalal7' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-8', attributes: { class: styles.tag }, children: [{ content: 'Lalal8' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-9', attributes: { class: styles.tag }, children: [{ content: 'Lalal9' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-10', attributes: { class: styles.tag }, children: [{ content: 'Lalal10' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              { tag: 'div', _key: 'tag-11', attributes: { class: styles.tag }, children: [{ content: 'Lalal11' }] }, // eslint-disable-line @typescript-eslint/naming-convention
              {
                tag: IconWebComponent.tag,
                _key: 'backward-icon', // eslint-disable-line @typescript-eslint/naming-convention
                attributes: {
                  slot: ScrollcarouselWebComponent.sectionIdentifiers.BACWARD_SCROLL,
                  config: { ...(isVertical ? faCaretUp : faCaretLeft), namespace: 'fa5' },
                },
              },
              {
                tag: IconWebComponent.tag,
                _key: 'forward-icon', // eslint-disable-line @typescript-eslint/naming-convention
                attributes: {
                  slot: ScrollcarouselWebComponent.sectionIdentifiers.FORWARD_SCROLL,
                  config: { ...(isVertical ? faCaretDown : faCaretRight), namespace: 'fa5' },
                },
              },
            ],
          },
          {
            tag: CheckboxWebComponent.tag,
            _key: 'orientation', // eslint-disable-line @typescript-eslint/naming-convention
            attributes: { id: 'orientation', value: isVertical },
            eventListeners: { change: onOrientationChange },
          },
          {
            tag: 'label',
            _key: 'orientation-label', // eslint-disable-line @typescript-eslint/naming-convention
            attributes: { for: 'orientation' },
            children: [{ content: 'Vertical orientation' }],
          },
          {
            tag: 'select',
            _key: 'controls-mode', // eslint-disable-line @typescript-eslint/naming-convention
            attributes: { id: 'controlsMode' },
            eventListeners: { change: onControlsModeChange },
            children: [
              {
                tag: 'option',
                _key: 'default', // eslint-disable-line @typescript-eslint/naming-convention
                attributes: { value: 'default', selected: controlsMode === 'default' },
                children: [{ content: 'Default controls' }],
              },
              {
                tag: 'option',
                _key: 'floating', // eslint-disable-line @typescript-eslint/naming-convention
                attributes: { value: 'floating', selected: controlsMode === 'floating' },
                children: [{ content: 'Floating controls' }],
              },
            ],
          },
          {
            tag: 'label',
            _key: 'controls-mode-label', // eslint-disable-line @typescript-eslint/naming-convention
            attributes: { for: 'controlsMode' },
            children: [{ content: 'Controls mode' }],
          },
          {
            tag: CheckboxWebComponent.tag,
            _key: 'fullHero', // eslint-disable-line @typescript-eslint/naming-convention
            attributes: { id: 'fullHero', value: fullHero },
            eventListeners: { change: onFullHeroChange },
          },
          {
            tag: 'label',
            _key: 'full-hero-label', // eslint-disable-line @typescript-eslint/naming-convention
            attributes: { for: 'fullHero' },
            children: [{ content: 'Full hero' }],
          },
        ],
      },
    ]
  }

  static register = () => {
    ScrollcarouselWebComponent.register()
    CheckboxWebComponent.register()
    IconWebComponent.register()
    if (!window.customElements.get(ScrollcarouselDemoWebComponent.tag)) {
      window.customElements.define(ScrollcarouselDemoWebComponent.tag, ScrollcarouselDemoWebComponent)
    }
  }

  static renderer: IRenderingEngine<DemoTemplateArgsType> = new WebcomponentRenderer<DemoTemplateArgsType>(
    '@enhanced-dom/ScrollcarouselDemoWebComponent',
    ScrollcarouselDemoWebComponent.template,
  )

  private _attributes: DemoStateType = {
    orientation: ScrollOrientations.HORIZONTAL,
    controlsMode: 'default',
    fullHero: false,
  }

  private _resetCarouselScroll = () => {
    const carousel = this.shadowRoot?.querySelector(ScrollcarouselWebComponent.tag) as ScrollcarouselWebComponent | null
    if (carousel) {
      carousel.value = 0
    }
  }

  private _onOrientationChange = (event: Event) => {
    event.stopPropagation()
    this._attributes.orientation = (event.currentTarget as CheckboxWebComponent).value
      ? ScrollOrientations.VERTICAL
      : ScrollOrientations.HORIZONTAL
    this._resetCarouselScroll()
    this.render()
  }

  private _onControlsModeChange = (event: Event) => {
    event.stopPropagation()
    this._attributes.controlsMode = (event.currentTarget as HTMLSelectElement).value as ControlsModeType
    this.render()
  }

  private _onFullHeroChange = (event: Event) => {
    event.stopPropagation()
    this._attributes.fullHero = (event.currentTarget as CheckboxWebComponent).value
    this._resetCarouselScroll()
    this.render()
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  render = debounce(
    () => {
      if (!this.shadowRoot) {
        return
      }
      ScrollcarouselDemoWebComponent.renderer.render(this.shadowRoot, {
        ...this._attributes,
        onOrientationChange: this._onOrientationChange,
        onControlsModeChange: this._onControlsModeChange,
        onFullHeroChange: this._onFullHeroChange,
      })
    },
    10,
    { leading: false, trailing: true },
  )

  connectedCallback() {
    this.render()
  }

  disconnectedCallback() {
    this.render.cancel()
  }
}
