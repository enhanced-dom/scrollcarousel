import { DetailedHTMLProps, HTMLAttributes } from 'react'
import { withReactAdapter } from '@enhanced-dom/react'

import { ScrollcarouselWebComponent, ScrollcarouselWebComponentAttributes } from '../src'

declare type ScrollcarouselComponentProps = ScrollcarouselWebComponentAttributes &
  DetailedHTMLProps<HTMLAttributes<ScrollcarouselWebComponent>, ScrollcarouselWebComponent>

export const Scrollcarousel = withReactAdapter<
  ScrollcarouselWebComponent,
  never[],
  typeof ScrollcarouselWebComponent,
  ScrollcarouselComponentProps,
  never,
  'renderer' | 'orientations' | 'cssVariables' | 'sectionIdentifiers'
>({
  type: ScrollcarouselWebComponent,
  hoistedProps: ['renderer', 'orientations', 'cssVariables', 'sectionIdentifiers'],
})
